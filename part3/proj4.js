document.addEventListener('DOMContentLoaded', () => {
    const listItems = document.getElementById("list-items");
    const expenseForm = document.getElementById("expense-form");
    const amountInput = document.getElementById("amount");
    const expenseNameInput = document.getElementById("expense-name");
    let total = 0;

    const totalDisplay = document.createElement("p");
    totalDisplay.style.marginTop = "20px";
    totalDisplay.style.fontWeight = "bold";
    updateTotalDisplay();
    listItems.parentElement.appendChild(totalDisplay);

    function updateTotalDisplay() {
        totalDisplay.textContent = `Total: ₹${total}`;
    }

    expenseForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = expenseNameInput.value.trim();
        const amount = parseFloat(amountInput.value);

        if (name && !isNaN(amount)) {
            total += amount;

            const li = document.createElement("li");
            li.textContent = `${name} - ₹${amount}`;
            li.dataset.amount = amount;  

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.style.marginLeft = "10px";
            removeBtn.style.backgroundColor = "red";
            removeBtn.style.color = "white";
            removeBtn.style.border = "none";
            removeBtn.style.borderRadius = "4px";
            removeBtn.style.cursor = "pointer";

            removeBtn.addEventListener("click", () => {
                const expenseAmount = parseFloat(li.dataset.amount); 
                total -= expenseAmount;
                listItems.removeChild(li);
                updateTotalDisplay();
            });

            li.appendChild(removeBtn);
            listItems.appendChild(li);

            expenseNameInput.value = "";
            amountInput.value = "";
            updateTotalDisplay();
        }
    });
});
