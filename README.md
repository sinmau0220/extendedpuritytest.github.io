# POE2 碑牌詞綴價值判定器

在 Windows 用 Edge 或 Chrome 開啟 `index.html`。選擇「匯入 JSON」並開啟
`example-rules.json` 可試用。這份檔案的詞綴和價格都是假資料。

勾選前綴與後綴，按「判定價值」。按「匯出 JSON 備份」可下載目前載入的整份資料，
下次開啟頁面時可重新匯入。成功匯入會替換目前的資料並清除勾選，若要保留目前資料，
請先匯出。匯入失敗時仍可使用原本已載入的資料。

可用文字編輯器複製範例來建立自己的規則檔。保留 `version: 1`，為資料填寫
`label`，在 `prefixes` 和 `suffixes` 加入具有 `id` 和 `label` 的詞綴。
同一組內的 ID 不可重複。每條規則以 ID 參照詞綴，填寫 `grade` 與
`price.min`、`price.max`、`price.currency`。價格區間由匯入檔案提供。

規則中的所有詞綴都勾選時即命中，額外勾選不會取消命中。多條規則命中時依 S、A、B
順序判定，同級採用檔案中最前面的規則。資料和判定都在本機瀏覽器內處理。

改編自 [Extended Purity Test](https://github.com/safron1111/extendedpuritytest.github.io)。
原始 MIT 授權及版權聲明見 [LICENSE](LICENSE)。
