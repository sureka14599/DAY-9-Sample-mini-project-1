  function addItem() {
      const itemInput = document.getElementById("itemInput");
      const qtyInput = document.getElementById("qtyInput");
      const list = document.getElementById("shoppingList");

      const item = itemInput.value.trim();
      const qty = qtyInput.value.trim();

      if (item !== "" && qty !== "") {
        const li = document.createElement("li");
        li.textContent = `${item} (x${qty})`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "❌";
        removeBtn.className = "remove-btn";
        removeBtn.onclick = () => list.removeChild(li);

        li.appendChild(removeBtn);
        list.appendChild(li);

        itemInput.value = "";
        qtyInput.value = "";
      }
    }

    function clearList() {
      document.getElementById("shoppingList").innerHTML = "";
    }
