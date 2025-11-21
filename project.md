# SUI価格取得＆表示ミニアプリ 設計書

## 1. ゴール・概要

- **目的**  
  - 仮想通貨 **SUI** の現在価格を **Binance** の公開APIから取得し、  
    ブラウザ画面に「価格」と「取得日時（日本時間）」をシンプルに表示する。
- **フロントエンド構成**
  - 純粋なフロントエンドのみ（サーバーなし）
  - ファイル構成：
    - `index.html`
    - `style.css`
    - `main.ts`（TypeScript → ブラウザ向けにトランスパイルして利用）

## 2. 使用する主な技術

- **HTML5**
- **CSS3**
- **TypeScript**

## 3. Binance API の仕様

- URL: `https://api.binance.com/api/v3/ticker/price?symbol=SUIUSDT`
- メソッド: `GET`
- レスポンス例:
```json
{
  "symbol": "SUIUSDT",
  "price": "1.23450000"
}
```

## 4. 画面仕様

### 4.1 レイアウト要素
- タイトル  
- 価格表示  
- 取得日時表示  
- 更新ボタン  

### 4.2 CSSの方向性
- カード風UI  
- 中央寄せ、白背景、軽いシャドウ  
- ボタンは青系  

## 5. TypeScript ロジック仕様

### 5.1 型定義
```ts
type BinancePriceResponse = {
  symbol: string;
  price: string;
};
```

### 5.2 メイン処理
- DOMContentLoadedイベントで初期化
- fetch APIでSUI価格取得
- 日本時間フォーマット
- エラー時は "--" 表示

### 5.3 擬似コード
```ts
async function fetchSuiPrice() { ... }
document.addEventListener("DOMContentLoaded", () => {
  fetchSuiPrice();
});
```

## 6. ファイル要件

### 6.1 index.html
- タイトル、価格表示エリア、更新ボタンを配置。
- `<script src="./main.js" defer></script>` を読み込み。

### 6.2 style.css
- カードUIの装飾。  

### 6.3 main.ts
- fetch → DOM反映  
- ボタンイベント  

## 7. ビルド手順（VSCode）

```
npm init -y
npm install --save-dev typescript
npx tsc --init
npx tsc main.ts
```

## 8. 注意点
- CORS問題は基本発生しない想定  
- API変更時は適宜修正  
