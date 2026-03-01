const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveToLocalStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  expenses.forEach((expense, index) => {
    total += Number(expense.amount);

    const li = document.createElement("li");
    li.innerHTML = `
      ${expense.title} - ${expense.amount} DH
      <span class="delete" onclick="deleteExpense(${index})">X</span>
    `;
    expenseList.appendChild(li);
  });

  totalDisplay.textContent = total;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveToLocalStorage();
  renderExpenses();
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = titleInput.value;
  const amount = amountInput.value;

  expenses.push({ title, amount });

  saveToLocalStorage();
  renderExpenses();

  titleInput.value = "";
  amountInput.value = "";
});

renderExpenses();