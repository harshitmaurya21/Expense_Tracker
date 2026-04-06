const API = "http://localhost:8080";

function loadExpenses() {
    fetch(API + "/expenses")
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("list");
        list.innerHTML = "";

        let total = 0;

        data.forEach(exp => {
            total += exp.amount;

            let li = document.createElement("li");
            li.innerHTML = `${exp.name} - ₹${exp.amount} 
            <button onclick="deleteExpense(${exp.id})">X</button>`;
            list.appendChild(li);
        });

        document.getElementById("total").innerText = total;
    });
}

function addExpense() {
    const name = document.getElementById("name").value;
    const amount = document.getElementById("amount").value;

    fetch(API + "/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, amount })
    }).then(loadExpenses);
}

function deleteExpense(id) {
    fetch(API + "/delete/" + id, { method: "DELETE" })
    .then(loadExpenses);
}

loadExpenses();