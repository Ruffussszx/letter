const messages = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector(".no-button");
    const yesButton = document.querySelector(".yes-button");

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(
        window.getComputedStyle(yesButton).fontSize
    );

    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    document.getElementById("main-container").innerHTML = `
        <h1>Knew you would say yes! ❤️</h1>
        <div class="cat">😻💖🎉</div>
        <p class="subtitle">Let's plan our date! Pick when and where:</p>

        <div class="planner-card">
            <label for="date-input">📅 Which day?</label>
            <input type="date" id="date-input" required>

            <label for="time-input">⏰ What time?</label>
            <input type="time" id="time-input" required>

            <label for="place-input">📍 Where should we go?</label>
            <input type="text" id="place-input" placeholder="e.g., Coffee shop, Dinner, Movie..." required>

            <button class="submit-date-btn" onclick="confirmDate()">Confirm Our Date 💌</button>
        </div>
    `;
}

function confirmDate() {
    const dateVal = document.getElementById("date-input").value;
    const timeVal = document.getElementById("time-input").value;
    const placeVal = document.getElementById("place-input").value.trim();

    if (!dateVal || !timeVal || !placeVal) {
        alert("Please fill in the date, time, and place first! ❤️");
        return;
    }

    let [hours, minutes] = timeVal.split(":");
    hours = parseInt(hours);
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    const formattedTime = `${hours}:${minutes} ${ampm}`;

    document.getElementById("main-container").innerHTML = `
        <h1>It's a Date! 🥰</h1>
        <div class="cat">🥂🌹🐱</div>
        <div class="summary-box">
            <strong>📅 Date:</strong> ${dateVal}<br>
            <strong>⏰ Time:</strong> ${formattedTime}<br>
            <strong>📍 Place:</strong> ${placeVal}
        </div>
        <p class="screenshot-note">See you there pretty! 💌</p>
    `;
}