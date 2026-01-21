const items = ["sword", "spear", "axe", "poop"];
const itemDiv = document.getElementById("items");
items.forEach(item => {
    if (itemDiv === null) return;
    itemDiv.innerText += item
});