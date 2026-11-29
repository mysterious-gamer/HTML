function changeTheme() {
    document.getElementById("houseArea").style.backgroundColor = "orange";
    document.getElementById("title").style.color = "red";
    document.getElementById("message").textContent = "Welcome to the spooky party!";
}

function showGhost() {
    document.getElementById("ghost").style.display = "block";
    document.getElementById("message").textContent = "Boo! You found the ghost!";
}

function hideGhost() {
    document.getElementById("ghost").style.display = "none";
}

function rotateHouse() {
    document.getElementById("house").style.transform = "rotate(34deg";
}

function resizeTitle() {
    document.getElementById("title").style.fontSize = "55px";
}