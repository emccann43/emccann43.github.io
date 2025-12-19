// Get the current hour (0-23)
        const hour = new Date().getHours();
        let greeting;

        // The if statement to check the condition
        if (hour < 12) {
            greeting = "Good morning!";
        } else {
            greeting = "Good afternoon!";
        }

        // Place the result into the HTML element with id="greeting"
        document.getElementById("greeting").textContent = greeting

