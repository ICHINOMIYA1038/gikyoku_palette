import Link from "next/link";

// 2026-12-22 の保存先の移し替えと、規約・ポリシーの改定のお知らせ（効力の日の 14 日前から出す。2026-12-08 オーナー了承）。
// 切り替えの日に新しいパレット（gikyoku_editor の palette/）へ替わるので、この部品はそのときに役目を終える
export const REVISION_DATE = "2026年12月22日";

export function RevisionNoticeBar() {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-900">
      <p className="mx-auto max-w-6xl px-4 py-2 text-sm leading-relaxed">
        {REVISION_DATE}に、戯曲パレットのデータの保存先を Cloudflare に移し、プライバシーポリシーと利用規約を改めます。使い方は変わりません。ログインも今の戯曲 ID のままです。改定の内容は、
        <Link href="/privacy#revision" className="underline underline-offset-2">プライバシーポリシー</Link>と
        <Link href="/terms#revision" className="underline underline-offset-2">利用規約</Link>
        のページでご確認ください。
      </p>
    </div>
  );
}

/** 規約・ポリシーのページの頭に出す、改定する所の一覧 */
export function RevisionBox({ items }: { items: { where: string; text: string }[] }) {
  return (
    <section id="revision" className="mb-10 rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-950">
      <h2 className="text-lg font-semibold">{REVISION_DATE}からの改定</h2>
      <p className="mt-1 text-sm">次の所を改めます。そのほかは変わりません。</p>
      <dl className="mt-4 space-y-3 text-sm leading-relaxed">
        {items.map((it) => (
          <div key={it.where}>
            <dt className="font-semibold">{it.where}</dt>
            <dd className="mt-0.5">{it.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
