<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# aiichiro.jp

福岡を拠点に活動するWebエンジニア、大賀愛一郎のポートフォリオサイトです。React + TypeScript + Viteで構築されたシングルページアプリケーションで、Three.jsによる3Dシーンやスクロール連動アニメーションを随所に取り入れています。

## はじめに

**前提条件:** Node.js がインストールされていること

1. 依存パッケージをインストールします。
   ```
   npm install
   ```
2. `.env.local` に `GEMINI_API_KEY` を設定します。
3. 開発サーバーを起動します。
   ```
   npm run dev
   ```

## コマンド一覧

| コマンド | 説明 |
|---|---|
| `npm run dev` | 開発サーバーをポート3000で起動する |
| `npm run build` | 本番用ビルドを実行する |
| `npm run preview` | 本番ビルドをプレビューする |

## 技術スタック

- **フレームワーク:** React 19 + TypeScript（Strictモード）
- **ビルドツール:** Vite
- **スタイリング:** Tailwind CSS v4（`@tailwindcss/vite`プラグインによるビルド時処理）
- **アニメーション:** `motion`パッケージによるスクロール連動アニメーション、Vara.jsによる手書き風SVGアニメーション
- **3D表現:** Three.js / `@react-three/fiber` / `@react-three/drei`
- **フォント:** Google Fonts CDN（Noto Sans JP、Shippori Mincho、JetBrains Mono 他）

## ディレクトリ構成

```
src/
  main.tsx                    ← エントリーポイント
  App.tsx                     ← ルートレイアウト
  constants.ts                ← セクションIDやカラー定数
  types/global.d.ts           ← Vara.js と R3F の型宣言
  styles/
    globals.css               ← Tailwind v4 + カスタムCSS
    preloader.css             ← プリローダーの3Dアニメーション
  data/content.ts             ← すべてのテキストコンテンツ
  hooks/useScrollProgress.ts  ← スクロール進捗を取得するフック
  components/
    layout/                   ← Navigation, Footer, TwoColumnSection
    sections/                 ← Hero, About, TechStack, Contact
    ui/                       ← Preloader, ErrorBoundary
    scenes/                   ← BackgroundScene, RubiksScene, BuildingBlocksScene, ProfileScene
```
