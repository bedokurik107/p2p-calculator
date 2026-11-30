
const buyAmount = document.getElementById("buyAmount");
const buyRate = document.getElementById("buyRate");
const sellAmount = document.getElementById("sellAmount");
const sellRate = document.getElementById("sellRate");

const boughtUsdt = document.getElementById("boughtUsdt");
const receivedRub = document.getElementById("receivedRub");

const initialResult = document.getElementById("initialResult");
const finalResult = document.getElementById("finalResult");
const profit = document.getElementById("profit");

const spread = document.getElementById("spread");
const roi = document.getElementById("roi");

function format(value, digits = 2) {
    return new Intl.NumberFormat("ru-RU", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
    }).format(value);
}

function showDash() {
    receivedRub.textContent = "—";
    finalResult.textContent = "—";
    profit.textContent = "—";
    spread.textContent = "—";
    roi.textContent = "—";
    profit.closest(".profit-box").classList.remove("negative");
}

function calculate() {
    const initial = Number(buyAmount.value);
    const purchaseRate = Number(buyRate.value);
    const sold = Number(sellAmount.value);
    const saleRate = Number(sellRate.value);

    const leftFilled =
        buyAmount.value.trim() !== "" &&
        buyRate.value.trim() !== "" &&
        initial > 0 &&
        purchaseRate > 0;

    const rightFilled =
        sellAmount.value.trim() !== "" &&
        sellRate.value.trim() !== "" &&
        sold > 0 &&
        saleRate > 0;

    // Левый стакан: показываем покупку сразу
    if (leftFilled) {
        const purchased = initial / purchaseRate;

        boughtUsdt.textContent = format(purchased, 7) + " USDT";
        initialResult.textContent = format(initial) + " ₽";
    } else {
        boughtUsdt.textContent = "—";
        initialResult.textContent = "—";
    }

    // Пока правый стакан не заполнен, итог не показываем
    if (!leftFilled || !rightFilled) {
        showDash();
        return;
    }

    // Оба стакана заполнены: рассчитываем итог
    const final = sold * saleRate;
    const netProfit = final - initial;
    const spreadValue =
        ((saleRate - purchaseRate) / purchaseRate) * 100;
    const roiValue = (netProfit / initial) * 100;

    receivedRub.textContent = format(final) + " ₽";
    finalResult.textContent = format(final) + " ₽";

    profit.textContent =
        (netProfit > 0 ? "+" : netProfit < 0 ? "−" : "") +
        format(Math.abs(netProfit)) + " ₽";

    spread.textContent =
        (spreadValue > 0 ? "+" : spreadValue < 0 ? "−" : "") +
        format(Math.abs(spreadValue)) + "%";

    roi.textContent =
        (roiValue > 0 ? "+" : roiValue < 0 ? "−" : "") +
        format(Math.abs(roiValue)) + "%";

    profit.closest(".profit-box").classList.toggle(
        "negative",
        netProfit < 0
    );
}

[buyAmount, buyRate, sellAmount, sellRate].forEach(input => {
    input.addEventListener("input", calculate);
});

document.getElementById("reset").addEventListener("click", () => {
    buyAmount.value = "";
    buyRate.value = "";
    sellAmount.value = "";
    sellRate.value = "";
    calculate();
});

calculate();
