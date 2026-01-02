let sales = JSON.parse(localStorage.getItem("sales")) || [];
let stockSummary = JSON.parse(localStorage.getItem("stockSummary")) || {};
let stockHistory = JSON.parse(localStorage.getItem("stockHistory")) || [];

function showPage(page, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");

  document.querySelectorAll(".nav button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  if (page === "history") renderHistory();
  if (page === "stock") renderStock();
}

function setTodayDate() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("date").value = today;
  document.getElementById("stockDate").value = today;
}

window.onload = () => {
  setTodayDate();
  updateTotals();
};

document.getElementById("weight").addEventListener("input", calculateCash);
document.getElementById("rate").addEventListener("input", calculateCash);

function calculateCash() {
  const w = parseFloat(weight.value) || 0;
  const r = parseFloat(rate.value) || 0;
  cash.value = (w * r).toFixed(2);
}

function addSale() {
  const sale = {
    bill: bill.value,
    customer: customer.value,
    date: date.value,
    item: item.value,
    weight: parseFloat(weight.value),
    cash: parseFloat(cash.value),
    balance: parseFloat(balance.value) || 0
  };

  sales.push(sale);
  stockSummary[sale.item] = (stockSummary[sale.item] || 0) - sale.weight;

  localStorage.setItem("sales", JSON.stringify(sales));
  localStorage.setItem("stockSummary", JSON.stringify(stockSummary));

  document.querySelectorAll(".form input").forEach(i => i.value = "");
  setTodayDate();
  updateTotals();
}

function addStock() {
  const purchase = {
    date: stockDate.value,
    item: stockItem.value,
    weight: parseFloat(stockWeight.value)
  };

  stockHistory.push(purchase);
  stockSummary[purchase.item] = (stockSummary[purchase.item] || 0) + purchase.weight;

  localStorage.setItem("stockHistory", JSON.stringify(stockHistory));
  localStorage.setItem("stockSummary", JSON.stringify(stockSummary));

  stockItem.value = "";
  stockWeight.value = "";

  renderStock();
}

function renderStock() {
  stockBody.innerHTML = "";
  stockHistory.forEach(p => {
    stockBody.innerHTML += `
      <tr>
        <td>${p.date}</td>
        <td>${p.item}</td>
        <td>${p.weight.toFixed(3)} g</td>
      </tr>`;
  });
}

function updateTotals() {
  let tw = 0, tc = 0, tb = 0;

  sales.forEach(s => {
    tw += s.weight;
    tc += s.cash;
    tb += s.balance;
  });

  totalWeight.innerText = tw.toFixed(3) + " g";
  totalCash.innerText = "₹ " + tc.toFixed(2);
  totalBalance.innerText = "₹ " + tb.toFixed(2);
  entries.innerText = sales.length;
}

function renderHistory(filter = "") {
  historyBody.innerHTML = "";
  sales.filter(s => !filter || s.date === filter)
    .forEach(s => {
      historyBody.innerHTML += `
      <tr>
        <td>${s.date}</td>
        <td>${s.bill}</td>
        <td>${s.customer}</td>
        <td>${s.item}</td>
        <td>${s.weight}</td>
        <td>₹${s.cash}</td>
        <td>₹${s.balance}</td>
      </tr>`;
    });
}

function filterHistory(date) {
  renderHistory(date);
}
