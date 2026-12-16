
// SEARCH TOOLS

const searchInput = document.getElementById("searchInput");
const toolCards = document.querySelectorAll(".tool-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();
    let visibleCount = 0;

    toolCards.forEach(function (card) {

        const cardText = card.innerText.toLowerCase();

        if (cardText.includes(searchText)) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.hidden = visibleCount !== 0;

});


// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerText = "☀ Light Mode";
    } else {
        themeBtn.innerText = "☾ Midnight Cyber Dark";
    }

});


// INDIA CLOCK

function updateClock() {

    const indiaTime = document.getElementById("indiaTime");

    const now = new Date();

    indiaTime.textContent = now.toLocaleTimeString(
        "en-IN",
        {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        }
    );

}

updateClock();
setInterval(updateClock, 1000);
