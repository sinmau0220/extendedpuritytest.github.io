"use strict";

const groups = ["prefixes", "suffixes"];
const grades = ["S", "A", "B"];
const fileInput = document.getElementById("import-file");
const exportButton = document.getElementById("export");
const evaluateButton = document.getElementById("evaluate");
const form = document.getElementById("affix-form");
const status = document.getElementById("status");
const result = document.getElementById("result");
let dataset;
let importSequence = 0;

function requireValid(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

function isText(value) {
    return typeof value === "string" && value.trim() !== "";
}

function parseDataset(text) {
    const data = JSON.parse(text.replace(/^\uFEFF/, ""));
    requireValid(data?.version === 1, "version 必須為 1。");
    requireValid(isText(data.label), "請填寫資料名稱 label。");

    const idsByGroup = {};
    for (const group of groups) {
        requireValid(Array.isArray(data[group]), group + " 必須是陣列。");
        const ids = new Set();
        for (const affix of data[group]) {
            requireValid(isText(affix?.id) && isText(affix?.label), group + " 的詞綴缺少 id 或 label。");
            requireValid(!ids.has(affix.id), group + " 有重複 ID：" + affix.id);
            ids.add(affix.id);
        }
        idsByGroup[group] = ids;
    }

    requireValid(Array.isArray(data.rules), "rules 必須是陣列。");
    for (const [index, rule] of data.rules.entries()) {
        const title = "第 " + (index + 1) + " 條規則";
        requireValid(isText(rule?.label) && grades.includes(rule.grade), title + " 缺少名稱或等級無效。");
        for (const group of groups) {
            const ids = rule[group];
            requireValid(Array.isArray(ids) && ids.every(id => idsByGroup[group].has(id)),
                title + " 的 " + group + " 必須是有效的詞綴 ID 陣列。");
            requireValid(new Set(ids).size === ids.length, title + " 有重複的詞綴 ID。");
        }
        requireValid(rule.prefixes.length + rule.suffixes.length > 0, title + " 至少需要一項詞綴。");
        const price = rule.price;
        requireValid(Number.isFinite(price?.min) && Number.isFinite(price?.max)
            && price.min >= 0 && price.max >= price.min && isText(price.currency),
            title + " 的價格區間或幣別無效。");
    }
    return data;
}

function renderDataset(data) {
    for (const group of groups) {
        const container = document.getElementById(group);
        container.replaceChildren();
        for (const affix of data[group]) {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "checkbox";
            input.name = group;
            input.value = affix.id;
            label.append(input, " " + affix.label);
            container.append(label);
        }
    }
    document.getElementById("dataset").textContent = data.label;
    result.textContent = "";
    exportButton.disabled = false;
    evaluateButton.disabled = false;
}

function findMatchingRule(rules, selected) {
    for (const grade of grades) {
        const match = rules.find(rule => rule.grade === grade
            && groups.every(group => rule[group].every(id => selected[group].has(id))));
        if (match) {
            return match;
        }
    }
}

fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) {
        return;
    }
    fileInput.value = "";
    const sequence = ++importSequence;
    try {
        const imported = parseDataset(await file.text());
        if (sequence !== importSequence) {
            return;
        }
        dataset = imported;
        renderDataset(dataset);
        status.textContent = "已匯入 " + dataset.prefixes.length + " 個前綴、"
            + dataset.suffixes.length + " 個後綴、" + dataset.rules.length + " 條規則。";
    } catch (error) {
        if (sequence === importSequence) {
            const detail = error instanceof SyntaxError ? "檔案不是有效的 JSON。" : error.message;
            status.textContent = "匯入失敗：" + detail;
        }
    }
});

exportButton.addEventListener("click", () => {
    const backup = new Blob([JSON.stringify(dataset, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(backup);
    const link = document.createElement("a");
    link.href = url;
    link.download = "poe2-affix-rules.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
});

form.addEventListener("change", () => {
    result.textContent = "";
});

form.addEventListener("submit", event => {
    event.preventDefault();
    if (!dataset) {
        return;
    }
    const values = new FormData(form);
    const selected = Object.fromEntries(groups.map(group => [group, new Set(values.getAll(group))]));
    const rule = findMatchingRule(dataset.rules, selected);
    result.textContent = rule
        ? rule.grade + " 級｜估價 " + rule.price.min + "–" + rule.price.max
            + " " + rule.price.currency + "｜命中：" + rule.label
        : "無符合規則。";
});
