# GitHub Pages 常設公開設計

## 目的

`yagutimay-dot/summer` の `main` ブランチを公開元とし、暑中見舞いサイトを次のURLで常設公開する。

`https://yagutimay-dot.github.io/summer/`

## 公開方式

GitHub ActionsでViteの本番ビルドを実行し、生成された `dist` をGitHub Pagesへデプロイする。`main`へのpushを公開契機とし、手作業でのファイル配置や専用の `gh-pages` ブランチは使用しない。

## アプリケーション設定

- Viteの `base` を `/summer/` に設定する。
- `public/videos/暑中見舞.mp4` は、`import.meta.env.BASE_URL` を基準に参照する。
- 既存のハッシュルーティング（`#/` と `#/summer-notice`）は維持する。
- ローカル開発ではViteが `BASE_URL` を適切に解決し、既存の開発手順を維持する。

## 自動公開処理

`.github/workflows/deploy-pages.yml` を追加し、次の順序で処理する。

1. `main`のソースを取得する。
2. Node.jsを準備する。
3. `npm ci`で依存関係を復元する。
4. `npm run build`で `dist` を生成する。
5. 生成物をGitHub Pagesへアップロードしてデプロイする。

ワークフローにはPages公開に必要な最小権限だけを付与し、同時実行時は古い処理をキャンセルする。

## GitHub設定

GitHubリポジトリのPages公開元を「GitHub Actions」に設定する。初回デプロイ後、Actionsの完了状態と公開URLを確認する。

## テストと確認

- テストで動画URLが `BASE_URL` を含むことを確認する。
- 既存テストをすべて実行する。
- 本番ビルドを実行し、生成されたHTML・JavaScript・CSS・動画参照が `/summer/` 配下で解決されることを確認する。
- デプロイ完了後、トップページと `#/summer-notice` の両方を実ブラウザで確認する。

## エラー時の扱い

- ビルドまたはテストが失敗した場合は公開せず、原因を修正してから再実行する。
- GitHub Pagesが未有効の場合は、リポジトリ設定で公開元をGitHub Actionsへ変更する。
- 公開直後に古い内容が表示される場合は、Actions完了を確認してから再読み込みする。

## 完了条件

- `https://yagutimay-dot.github.io/summer/` が表示できる。
- トップページの動画が読み込まれる。
- 「詳しく見る」から夏季休業案内へ移動できる。
- `main`への以後のpushで自動再公開される。
- Cloudflare Tunnelを停止しても常設URLが利用できる。
