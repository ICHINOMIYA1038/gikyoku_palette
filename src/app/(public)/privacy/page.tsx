import { RevisionBox } from "@/components/notice/revision-notice";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-2xl font-bold mb-2">プライバシーポリシー</h1>
      <p className="text-sm text-gray-500 mb-8">最終更新日: 2026年12月12日</p>

      <RevisionBox
        items={[
          { where: "1.（1）アカウント登録時に取得する情報", text: "戯曲 ID（戯曲図書館の共通アカウント。Google アカウントなどでログインします）を通じて、表示名・メールアドレス・プロフィール画像を受け取ります。戯曲 ID で扱う情報は、戯曲図書館のプライバシーポリシーに従います。" },
          { where: "2. 情報の利用目的", text: "「決済処理の実行」を「上演料の振込の報告および入金の確認の記録」に改めます（本サービスは上演料の決済を行いません。利用規約 第6条）。また「投稿された作品の閲覧数・ダウンロード数・上演許可の申請数の、投稿者への表示（本サービスおよび戯曲エディタの画面）」を加えます。" },
          { where: "3. 第三者サービスとの連携", text: "Cloudflare（配信、データとファイルの保存）、Supabase（戯曲 ID のログイン）、Slack（運営者への通知。送るのは、作品の題名、投稿者の表示名、作品のページの URL に限られます）に改めます。Google OAuth と Amazon S3 は使わなくなります。" },
          { where: "3の2. 外国にある第三者への保存の委託（新設）", text: "本サービスのデータは、米国の Cloudflare, Inc. が提供するサービスに保存します。運営者が同社に委託するのは、データの保存と配信だけです。同社が講じている個人情報の保護のための措置は、同社のプライバシーポリシーでご確認いただけます。米国の個人情報の保護に関する制度は、個人情報保護委員会の「外国における個人情報の保護に関する制度等の調査」（https://www.ppc.go.jp/personalinfo/legal/kaiseihogohou/ ）でご確認いただけます。" },
          { where: "6. データの保存期間", text: "「2026年12月22日にデータの保存先を移しました。移す前の保存先（Supabase・Amazon S3）に残る写しは、移した日から 30 日以内に削除します。」を加えます。" },
        ]}
      />

      <div className="space-y-8 text-gray-700 leading-relaxed">
        <section>
          <p>
            戯曲パレット（以下「本サービス」）は、ユーザーの個人情報の保護を重要と考え、以下のとおりプライバシーポリシーを定めます。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">1. 収集する情報</h2>
          <p className="mb-3">本サービスでは、以下の情報を収集します。</p>

          <h3 className="font-semibold mb-2">（1）アカウント登録時に取得する情報</h3>
          <p className="mb-2">
            Googleアカウントによる認証（OAuth）を通じて、以下の情報を取得します。
          </p>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>氏名（表示名）</li>
            <li>メールアドレス</li>
            <li>プロフィール画像</li>
          </ul>

          <h3 className="font-semibold mb-2">（2）サービス利用時に収集する情報</h3>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>投稿された作品の内容およびメタデータ</li>
            <li>上演許可の申請・承認に関する記録</li>
            <li>レビュー、ブックマーク等のユーザー操作履歴</li>
            <li>メッセージ機能を通じたやり取りの内容</li>
          </ul>

          <h3 className="font-semibold mb-2">（3）自動的に収集する情報</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>アクセス日時、IPアドレス</li>
            <li>ブラウザの種類、OS情報</li>
            <li>閲覧ページ、リファラー情報</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">2. 情報の利用目的</h2>
          <p className="mb-2">収集した情報は、以下の目的で利用します。</p>
          <ul className="list-disc list-inside space-y-1">
            <li>本サービスの提供、運営、改善</li>
            <li>ユーザーの認証およびアカウント管理</li>
            <li>上演許可の申請・管理・許可証の発行</li>
            <li>ユーザーへのお知らせ・通知の送信</li>
            <li>利用状況の分析およびサービス改善</li>
            <li>不正利用の検知・防止</li>
            <li>お問い合わせへの対応</li>
          </ul>
          <p className="mt-3">
            メッセージ機能でやり取りされた内容は、利用者どうしの通信として扱います。運営者が中身を見たり、分析や広告に使ったりすることはありません。ただし、通報を受けたとき、法令にもとづく求めがあったとき、利用者の生命・身体・財産を守るためにやむを得ないときは、必要な範囲で確かめることがあります。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">3. 第三者サービスとの連携</h2>
          <p className="mb-3">本サービスは、以下の第三者サービスを利用しています。各サービスのプライバシーポリシーもあわせてご確認ください。</p>

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-1">Google OAuth（認証）</h3>
              <p className="text-sm">
                ユーザー認証のためにGoogleアカウント情報を利用します。取得するのは氏名、メールアドレス、プロフィール画像に限られます。
              </p>
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                Google プライバシーポリシー
              </a>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-1">Supabase（データベース・認証基盤）</h3>
              <p className="text-sm">
                ユーザーデータおよびコンテンツの保存・管理に利用します。
              </p>
              <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                Supabase プライバシーポリシー
              </a>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-1">Amazon S3（ファイルストレージ）</h3>
              <p className="text-sm">
                ユーザーがアップロードした画像やPDFファイルの保存に利用します。
              </p>
              <a href="https://aws.amazon.com/jp/privacy/" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                AWS プライバシーポリシー
              </a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">4. Cookieの使用</h2>
          <p>
            本サービスでは、ユーザーの認証状態の維持およびサービスの利便性向上のためにCookieを使用します。ブラウザの設定によりCookieを無効にすることができますが、その場合、本サービスの一部の機能が利用できなくなる場合があります。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">5. 情報の第三者への提供</h2>
          <p className="mb-2">
            運営者は、以下の場合を除き、ユーザーの個人情報を第三者に提供しません。
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>ユーザーの同意がある場合</li>
            <li>法令に基づく開示要求があった場合</li>
            <li>人の生命・身体・財産の保護のために必要な場合</li>
            <li>上記「第三者サービスとの連携」に記載された範囲での情報連携</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">6. データの保存期間</h2>
          <p>
            ユーザーの個人情報は、アカウントが有効である期間中保存します。アカウント削除の申請があった場合は、合理的な期間内にデータを削除します。ただし、法令上の保存義務がある場合は、その期間が経過するまで保存することがあります。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">7. ユーザーの権利</h2>
          <p className="mb-2">ユーザーは、自身の個人情報について以下の権利を有します。</p>
          <ul className="list-disc list-inside space-y-1">
            <li>保有する個人情報の開示を求める権利</li>
            <li>個人情報の訂正・更新を求める権利</li>
            <li>個人情報の削除を求める権利</li>
            <li>アカウントの削除を求める権利</li>
          </ul>
          <p className="mt-2">
            これらの権利を行使する場合は、下記のお問い合わせ先までご連絡ください。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">8. セキュリティ</h2>
          <p>
            運営者は、個人情報の漏えい、紛失、改ざんを防止するため、適切な技術的・組織的な安全管理措置を講じます。ただし、インターネット上の通信において完全なセキュリティを保証することはできません。
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-3">9. ポリシーの変更</h2>
          <p>
            運営者は、必要に応じて本プライバシーポリシーを変更できるものとします。重要な変更がある場合は、本サービス上で通知いたします。変更後のポリシーは、本ページに掲載した時点で効力を生じます。
          </p>
        </section>

        <section className="border-t pt-6">
          <h2 className="text-lg font-semibold mb-3">お問い合わせ</h2>
          <p>
            個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
          </p>
          <p className="mt-2">
            メール:{" "}
            <a href="mailto:support@gikyokutosyokan.com" className="text-blue-600 hover:underline">
              support@gikyokutosyokan.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
