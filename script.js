let items = [];
const itemList = document.getElementById("item-List");

function makeList(filteredItems = items) {
  itemList.innerHTML = '';

  filteredItems.forEach((obj, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');

    // Format text with capitalized first letter
    let name = obj.name.charAt(0).toUpperCase() + obj.name.slice(1).toLowerCase();

    btn.textContent = name;
    btn.classList.add("item-btn");

    // Apply strike-through style if purchased
    if (obj.purchased) {
      btn.classList.add("purchased");
    }

    // Toggle purchased state on click
    btn.onclick = () => {
      obj.purchased = !obj.purchased;
      makeList(); // refresh to show new style
    };

    li.appendChild(btn);
    itemList.appendChild(li);
  });
}

// Adds a new item to the list
function addItem() {
  let userInput = document.getElementById("addItemName").value.trim().toLowerCase();

  if (userInput) {
    if (items.some(it => it.name === userInput)) {
      alert("Item already exists!");
    } else {
      items.push({ name: userInput, purchased: false });
      document.getElementById("addItemName").value = '';
    }
    makeList();
  }
}

// Shows all items by explicitly passing the full list
function showAll() {
    makeList(items);
}

// Filters and shows only purchased items
function showPurchase() {
  const purchasedItems = items.filter(item => item.purchased);
  makeList(purchasedItems);
}

// Filters and shows only unpurchased items
function showUnpurchase() {
  const unpurchasedItems = items.filter(item => !item.purchased);
  makeList(unpurchasedItems);
}