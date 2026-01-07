const apiAll = "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population";
const container = document.querySelector(".countries__wrapper");
const Continents = document.getElementById("select");
const Search = document.querySelector(".search");
const Loading = document.querySelector(".loading");

function fetchData(url) {
    Loading && (Loading.style.display = "flex");

    fetch(url)
        .then(res => res.json())
        .then(data => {
            container.innerHTML = "";
            data.forEach(({ name, flags, capital, population }) => {
                container.innerHTML += `
                <div class="countries">
                    <img src="${flags.png}" alt="${name.common}">
                    <h1 class="country-name">${name.common}</h1>
                    <h2>${capital ? capital[0] : "No capital"}</h2>
                    <p>👥 ${population.toLocaleString()}</p>
                </div>
                `;
            });
        })
        .finally(() => {
            Loading && (Loading.style.display = "none");
        });
}

fetchData(apiAll);

Continents.addEventListener("change", e => {
    const value = e.target.value;
    value === "all"
        ? fetchData(apiAll)
        : fetchData(`https://restcountries.com/v3.1/region/${value}?fields=name,flags,capital,region,population`);
});

Search.addEventListener("input", e => {
    const value = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".countries");
    const names = document.querySelectorAll(".country-name");

    names.forEach((name, i) => {
        cards[i].style.display = name.textContent.toLowerCase().includes(value)
            ? "flex"
            : "none";
    });
});