# IgxGrid 編集内容(トランザクション)を取得する

IgxGrid で一括編集を有効にし、編集内容 (トランザクション) を取得するサンプルです。
IgxGrid の `transactions` プロパティが返すトランザクション サービスの `getAggregatedChanges` メソッドを呼び出すと、編集内容を取得できます。引数に `false` を指定するとセル単位、`true` を指定すると行単位でまとめた内容になります。
画面の「transactions」ボタンを押すと、取得した編集内容をブラウザーのコンソールに出力します。

詳しい解説は、KB 記事「[IgxGrid 編集内容(トランザクション)を取得する](https://kb.jp.infragistics.com/?p=3450)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): IgxGrid の `batchEditing` を `true` にして、一括編集 (トランザクションの記録) を有効にしています。
- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで `grid.transactions.getAggregatedChanges(false)` を呼び出し、結果をコンソールに出力しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
