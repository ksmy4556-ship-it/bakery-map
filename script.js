const regionButtons = document.querySelectorAll(".region-button");
const bakeryCards = document.querySelectorAll(".bakery-card");
const dessertCards = document.querySelectorAll(".dessert-card");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const searchInput = document.querySelector("#bakery-name");
const searchButton = document.querySelector("#search-button");
const searchResult = document.querySelector("#search-result");
let selectedRegion = "all";

function filterCards() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    bakeryCards.forEach((card) => {
        const matchesRegion =
            selectedRegion === "all" ||
            selectedRegion === card.dataset.region;
        const matchesQuery = card.textContent.toLocaleLowerCase().includes(query);
        const isVisible = matchesRegion && matchesQuery;

        card.style.display = isVisible ? "" : "none";
        if (isVisible) visibleCount += 1;
    });

    dessertCards.forEach((card) => {
        const isVisible = card.textContent.toLocaleLowerCase().includes(query);

        card.style.display = isVisible ? "" : "none";
        if (isVisible) visibleCount += 1;
    });

    searchResult.textContent = query
        ? `검색 결과 ${visibleCount}개`
        : "";
}

regionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedRegion = button.dataset.region;

        regionButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        filterCards();
    });
});

searchButton.addEventListener("click", filterCards);
searchInput.addEventListener("input", filterCards);
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") filterCards();
});

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
