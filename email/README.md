# Outlookでの確認と送信

1. `powershell -ExecutionPolicy Bypass -File scripts/create-outlook-template.ps1` を実行します。
2. 作成された `email/outlook-summer-greeting.oft` をダブルクリックします。
3. 宛先、CC、BCCが空欄であることを確認します。
4. 件名が「暑中お見舞い・夏季休業のご案内」であることを確認します。
5. クラシック版Outlookでは動画の代わりに静止画が表示されます。静止画をクリックし、`https://yagutimay-dot.github.io/summer/email/` が開くことを確認します。
6. 宛先を入力し、自分宛てにテスト送信します。
7. 受信メールで本文、静止画、日付、詳細リンクを確認してから本番宛先へ送信します。

動画対応メールソフトではHTML5動画が表示されます。クラシック版Outlookや動画非対応メールソフトでは静止画が表示されます。宛先リストはテンプレートに保存しません。
