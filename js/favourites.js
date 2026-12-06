
const countryContainer = document.getElementById("countryContainer");

const selectedCountries = {
    IN: "Taj Mahal",
    CA: "Niagara Falls",
    FR: "Eiffel Tower",
    JP: "Mount Fuji",
    IT: "Colosseum",
    US: "Statue of Liberty",
    GB: "Big Ben",
    AU: "Sydney Opera House",
    EG: "Pyramids of Giza",
    BR: "Christ the Redeemer",
    SG: "Marina Bay Sands",
    MY: "Petronas Towers",
    TH: "Grand Palace",
    CH: "Matterhorn",
    CN: "Great Wall of China",
    ID: "Bali",
    KR: "Gyeongbokgung Palace",
    DE: "Brandenburg Gate",
    GR: "Santorini",
    TR: "Hagia Sophia"
};

async function getAttractionImage(attraction, countryName) {
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: `${attraction} ${countryName}`,
        gsrnamespace: "6",
        gsrlimit: "1",
        prop: "imageinfo",
        iiprop: "url",
        iiurlwidth: "600",
        format: "json",
        origin: "*"
    });

    const url = `https://commons.wikimedia.org/w/api.php?${params}`;
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Image request failed");
    }

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    if (pages.length === 0 || !pages[0].imageinfo?.[0]) {
        return null;
    }

    return {
        imageUrl: pages[0].imageinfo[0].thumburl ||
                  pages[0].imageinfo[0].url
    };
}

async function loadFavourites() {
    countryContainer.textContent = "Loading favourites...";

    try {
        const allCountries = await getCountries();
        const favouriteCodes =
            JSON.parse(localStorage.getItem("favourites")) || [];

        const favouriteCountries = allCountries.filter(country =>
            favouriteCodes.includes(country.cca2)
        );

        countryContainer.innerHTML = "";

        if (favouriteCountries.length === 0) {
            countryContainer.textContent =
                "You haven't added any favourite countries yet.";
            return;
        }

        for (const country of favouriteCountries) {
            const card = document.createElement("article");
            card.className = "country-card";

            const image = document.createElement("img");
            image.className = "country-image";
            image.alt = `${selectedCountries[country.cca2]} in ${country.name.common}`;

            const title = document.createElement("h2");
            title.textContent = country.name.common;

            const attraction = document.createElement("p");
            attraction.textContent =
                `Attraction: ${selectedCountries[country.cca2]}`;

            const capital = document.createElement("p");
            capital.textContent =
                `Capital: ${country.capital || "Not available"}`;

            const region = document.createElement("p");
            region.textContent =
                `Region: ${country.region || "Not available"}`;

            const removeButton = document.createElement("button");
removeButton.className = "favorite-button";
removeButton.textContent = "♥ Remove from Favourites";

removeButton.addEventListener("click", () => {
    let favourites =
        JSON.parse(localStorage.getItem("favourites")) || [];

    favourites = favourites.filter(
        code => code !== country.cca2
    );

    localStorage.setItem("favourites", JSON.stringify(favourites));

    card.remove();
});

card.append(image, title, attraction, capital, region, removeButton);
            countryContainer.appendChild(card);

            try {
                const imageData = await getAttractionImage(
                    selectedCountries[country.cca2],
                    country.name.common
                );

                if (imageData) {
                    image.src = imageData.imageUrl;
                }
            } catch (imageError) {
                console.error(
                    `Photo error for ${country.name.common}:`,
                    imageError
                );
            }
        }

    } catch (error) {
        console.error("Favourites error:", error);
        countryContainer.textContent =
            "Unable to load your favourite countries.";
    }
}

loadFavourites();
