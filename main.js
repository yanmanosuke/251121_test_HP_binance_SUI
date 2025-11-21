"use strict";
const API_URL = "https://api.binance.com/api/v3/ticker/price?symbol=SUIUSDT";
const priceElement = document.getElementById("price");
const timeElement = document.getElementById("timestamp");
const refreshButton = document.getElementById("refreshButton");
const statusElement = document.getElementById("status");
function formatJST(date) {
    const formatter = new Intl.DateTimeFormat("ja-JP", {
        timeZone: "Asia/Tokyo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
    return formatter.format(date).replace(/\//g, "-");
}
function setLoading(isLoading) {
    if (refreshButton) {
        refreshButton.disabled = isLoading;
        refreshButton.textContent = isLoading ? "更新中..." : "更新";
    }
    if (statusElement) {
        statusElement.textContent = isLoading ? "取得中..." : "";
    }
}
function showError(message) {
    if (statusElement) {
        statusElement.textContent = message;
        statusElement.style.color = "#c0392b";
    }
}
function clearError() {
    if (statusElement) {
        statusElement.textContent = "";
        statusElement.style.color = "";
    }
}
async function fetchSuiPrice() {
    if (!priceElement || !timeElement)
        return;
    setLoading(true);
    clearError();
    try {
        const response = await fetch(API_URL, { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        const data = (await response.json());
        const price = Number.parseFloat(data.price);
        if (Number.isNaN(price)) {
            throw new Error("Invalid price");
        }
        priceElement.textContent = price.toLocaleString("en-US", {
            minimumFractionDigits: 4,
            maximumFractionDigits: 4,
        });
        timeElement.textContent = formatJST(new Date());
    }
    catch (error) {
        priceElement.textContent = "--";
        timeElement.textContent = "--";
        showError("取得に失敗しました。再度お試しください。");
        console.error(error);
    }
    finally {
        setLoading(false);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    fetchSuiPrice();
    refreshButton === null || refreshButton === void 0 ? void 0 : refreshButton.addEventListener("click", fetchSuiPrice);
});
