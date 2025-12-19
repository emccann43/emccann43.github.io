let count = null;

function startCountdown() {
    const input = document.getElementById("countInput").value;
    count = parseInt(input);

    const displayElement = document.getElementById("display");
    displayElement.innerHTML = count; // Display initial count

    const countdownInterval = setInterval(() => {
        count--;
        displayElement.innerHTML = count;

        if (count <= 0) {
            clearInterval(countdownInterval); // Stop the interval when count reaches 0
            displayElement.innerHTML = "Santa's Coming";
        }
    }, 1000); // Update every 1 second
}