const Btn = document.getElementById("follow-btn");

// persistent counter
let count = 0;

function fill() {
    const progress = document.getElementById("p-bar");
    let followers = document.getElementById("followers");
    let number = document.getElementById("num");

    if (progress.value < progress.max) {
        progress.value += 1;
    }

    if (count < 100) {
        count += 1;
        number.textContent = `${count}/100`;

        followers.textContent = count;
    }
}
