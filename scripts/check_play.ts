import { config } from "dotenv";
config({ path: ".env.development.local" });
import { prisma } from "../src/lib/db";
async function main() {
  // 調べたい利用者のメールは環境変数で渡す（例: CHECK_EMAIL=you@example.com npx tsx scripts/check_play.ts）
  const email = process.env.CHECK_EMAIL;
  if (email) {
    const users = await prisma.$queryRaw<any[]>`SELECT id, email, "displayName" FROM "public"."User" WHERE email = ${email}`;
    console.log("user:", users);
  }
  const all = await prisma.palettePlay.findMany({ select: { id: true, title: true, authorId: true } });
  console.log("\nAll plays in local DB:");
  for (const x of all) console.log(`  ${x.id}  ${x.title}  (author=${x.authorId})`);
}
main().finally(() => prisma.$disconnect());
