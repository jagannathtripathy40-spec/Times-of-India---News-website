function filterNews(category) {

    let cards = document.querySelectorAll(".news-card");
    let found = 0;

    cards.forEach(card => {

        if (category === "All" ||
            card.dataset.category === category) {

            card.style.display = "block";
            found++;

        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        found === 0 ? "block" : "none";
}

function searchNews() {

    let search = document.getElementById("searchInput")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".news-card");
    let found = 0;

    cards.forEach(card => {

        let text = card.innerText.toLowerCase();

        if (text.includes(search)) {
            card.style.display = "block";
            found++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").style.display =
        found === 0 ? "block" : "none";
}

function readMore(title) {
    alert("You selected: " + title +
        "\nThis is a frontend demo news article.");
}