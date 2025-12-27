const API = "https://api.frankfurter.app";


const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const resultDiv = document.getElementById("result");
const popularBox = document.getElementById("popular");
const historyList = document.getElementById("historyList");


async function loadCurrencies(){
  const res = await fetch(`${API}/currencies`);
  const data = await res.json();

  Object.keys(data).forEach(code=>{
    fromSelect.innerHTML += `<option value="${code}">${code}</option>`;
    toSelect.innerHTML += `<option value="${code}">${code}</option>`;
  });

  fromSelect.value = "USD";
  toSelect.value = "EUR";
}


async function convert(){
  const amount = parseFloat(amountInput.value);

  if(!amount || amount <= 0){
    resultDiv.textContent = "Enter valid amount";
    return;
  }

  const res = await fetch(
    `${API}/latest?amount=${amount}&from=${fromSelect.value}&to=${toSelect.value}`
  );

  const data = await res.json();
  const rate = data.rates[toSelect.value];

  const text = `${amount} ${fromSelect.value} = ${rate} ${toSelect.value}`;

  resultDiv.textContent = text;

  addHistory(text);
}


document.getElementById("swap").onclick = ()=>{
  let t = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = t;
};


async function loadPopular(){
  const res = await fetch(`${API}/latest?from=USD`);
  const data = await res.json();

  const list = ["EUR","GBP","PHP","JPY","AUD","CAD"];

  popularBox.innerHTML = "";

  list.forEach(code=>{
    const val = data.rates[code];

    const div = document.createElement("div");
    div.className = "pop-item";

    div.innerHTML = `<strong>USD → ${code}</strong><br>1 = ${val}`;

    popularBox.appendChild(div);
  });
}


function addHistory(text){
  let hist = JSON.parse(localStorage.getItem("history") || "[]");

  hist.unshift(text);

  localStorage.setItem("history", JSON.stringify(hist));

  renderHistory();
}

function renderHistory(){
  let hist = JSON.parse(localStorage.getItem("history") || "[]");

  historyList.innerHTML = "";

  if(hist.length === 0){
    historyList.innerHTML = "<li>No conversions yet</li>";
    return;
  }

  hist.forEach(item=>{
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

document.getElementById("clearHistory").onclick = ()=>{
  localStorage.removeItem("history");
  renderHistory();
};


document.getElementById("themeToggle").onclick = ()=>{
  document.body.classList.toggle("dark");
};


document.getElementById("convert").onclick = convert;


loadCurrencies();
loadPopular();
renderHistory();
