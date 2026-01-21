const items = ["sword", "spear", "axe"];
const itemDiv = document.getElementById("items");
items.forEach(item => {
    if (itemDiv === null) return;
    itemDiv.insertAdjacentHTML("afterbegin", `<button>${item}</button><br>`);
});

// const enemies = ["orc", "goblin", "chach"];
// const enemyDiv = document.getElementById("enemies");
// enemies.forEach(enemy => {
//     if (enemyDiv === null) return;
//     enemyDiv.innerText += enemy + "\n"
// });



const enemies = ["orc", "goblin", "chach"];
const enemyDiv = document.getElementById("enemies");
enemies.forEach(enemy => {
    if (enemyDiv === null) return;
    enemyDiv.insertAdjacentHTML("afterbegin", `<button>${enemy}</button><br>`);
});