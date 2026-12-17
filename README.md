# IgxGrid サマリー行に合計のみを表示する。

IgxGrid のサマリー行に、合計だけを表示するサンプルです。
数値列の既定のサマリーは、個数、最小、最大、合計、平均を表示します。
`IgxSummaryOperand` を継承したクラスを作り、`operate` メソッドで合計 (`IgxNumberSummaryOperand.sum`) だけを返すようにして、列の `summaries` に指定しています。

詳しい解説は、KB 記事「[IgxGrid サマリー行に合計のみを表示する。](https://kb.jp.infragistics.com/?p=3676)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `IgxSummaryOperand` を継承した `SumSummary` クラスで、合計だけを返すカスタムのサマリーを定義しています。
- [src/app/home/home.html](src/app/home/home.html): `StockAmount` 列の `hasSummary` を有効にして、`summaries` に `SumSummary` を指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
