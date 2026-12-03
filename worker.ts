// Cloudflare Workers の入口。OpenNext が作る .open-next/worker.js に、cron（上演許可の期限切れ処理）を足す。
// Vercel では vercel.json の crons が /api/cron/expire-permissions を叩いていた。Workers では triggers.crons で
// scheduled() が呼ばれるので、同じ API を Worker の中から（ネットワークに出ずに）呼ぶ。
// .open-next はビルドで作られるので、このファイルは tsconfig の対象から外している（wrangler が束ねる）
import handler from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

type Env = { CRON_SECRET?: string; AUTH_URL?: string };
type Ctx = { waitUntil(promise: Promise<unknown>): void };
type Disconnectable = { $disconnect(): Promise<void> };

// src/lib/db.ts がこのリクエストで作った Prisma のクライアントを解放する。
// しないと wasm のクエリエンジンのメモリが積み上がり、Worker がメモリの上限で落ちる（戯曲図書館の worker.ts と同じ）。
// 対話型の $transaction(async tx => …) の後は、期限（既定 5 秒）が過ぎるまで $disconnect() してもメモリが返らないので、
// 応答のあと 6 秒待ってから解放する（今のパレットに $transaction は無いが、足したときに漏れないように）
const RELEASE_DELAY_MS = 6000;
const releasePrisma = async (ctx: object, delayMs = RELEASE_DELAY_MS) => {
  const clients = (globalThis as { __prismaRequestClients?: WeakMap<object, Disconnectable> }).__prismaRequestClients;
  if (!clients?.get(ctx)) return;
  if (delayMs > 0) await new Promise((resolve) => setTimeout(resolve, delayMs));
  const client = clients.get(ctx);
  if (!client) return;
  clients.delete(ctx);
  await client.$disconnect().catch(() => {});
};

// 本文を送り終えて（または途中で切られて）から解放する。本文を作りながら DB を読むページがあるため
const releaseAfterBody = (response: Response, ctx: Ctx, onReleased: () => void): Response => {
  if (!response.body) {
    ctx.waitUntil(releasePrisma(ctx).finally(onReleased));
    return response;
  }
  const { readable, writable } = new TransformStream();
  ctx.waitUntil(response.body.pipeTo(writable).catch(() => {}).finally(() => releasePrisma(ctx)).finally(onReleased));
  return new Response(readable, response);
};

// 応答を作り終える前に利用者が接続を切ると、下の releaseAfterBody まで進まないことがある。
// 最初に上限つきの解放を予約し、ふつうの解放が済んだらすぐ終わらせる
const FALLBACK_RELEASE_MS = 25_000; // waitUntil は応答のあと 30 秒まで
const reserveFallbackRelease = (ctx: Ctx): (() => void) => {
  let settle = () => {};
  const settled = new Promise<void>((resolve) => { settle = resolve; });
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<void>((resolve) => { timer = setTimeout(resolve, FALLBACK_RELEASE_MS); });
  ctx.waitUntil(Promise.race([settled.then(() => false), timeout.then(() => true)]).then((timedOut) => {
    clearTimeout(timer);
    if (timedOut) return releasePrisma(ctx, 0);
  }));
  return settle;
};

export default {
  async fetch(request: Request, env: unknown, ctx: Ctx): Promise<Response> {
    const settleFallback = reserveFallbackRelease(ctx);
    let response: Response;
    try {
      response = await handler.fetch(request, env, ctx);
    } catch (error) {
      ctx.waitUntil(releasePrisma(ctx).finally(settleFallback));
      throw error;
    }
    return releaseAfterBody(response, ctx, settleFallback);
  },

  async scheduled(_event: unknown, env: Env, ctx: { waitUntil(p: Promise<unknown>): void }): Promise<void> {
    const base = env.AUTH_URL || "https://palette.gikyokutosyokan.com";
    const request = new Request(`${base}/api/cron/expire-permissions`, {
      headers: { authorization: `Bearer ${env.CRON_SECRET ?? ""}` },
    });
    // 失敗（鍵の不一致の 401 や 500）を console.log のままにすると、止まり続けても気づけない。
    // console.error にして error-notifier（Slack の #x-errors）に出す
    try {
      const response: Response = await handler.fetch(request, env, ctx);
      const line = `cron expire-permissions: HTTP ${response.status} ${(await response.text()).slice(0, 500)}`;
      if (response.ok) console.log(line);
      else console.error(line);
    } catch (e) {
      console.error("cron expire-permissions: 実行できなかった", e);
    } finally {
      // cron の分のクライアントも解放する（scheduled は 1 日 1 回）
      await releasePrisma(ctx, 0);
    }
  },
};
