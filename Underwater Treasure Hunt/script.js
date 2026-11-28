let coins = 0;

function showClue(clue) {
    document.getElementById("message").textContent = clue;
}

function hideClue() {
    document.getElementById("message").textContent = "Explore the treasure  chests!";
}

function openChest(id, reward) {
    let chest = document.getElementById(id);

    if (chest.src.includes("closed.png")) {
        chest.src = "open.png";
        coins += reward;
        document.getElementById("score").textContent = coins;
        document.getElementById("message").textContent = "You discovered " + reward + " gold coins!";
    }
    else {
        document.getElementById("message").textContent = "You already opened this chest!";
    }
}

function restart() {

    coins = 0;

    document.getElementById("score").textContent = coins;

    document.getElementById("chest1").src = "closed.png";

    document.getElementById("chest2").src = "closed.png";

    document.getElementById("chest3").src = "closed.png";

    hideClue();

}