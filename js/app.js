
const countryContainer = document.getElementById("countryContainer");
const searchInput = document.getElementById("countrySearch");
const regionFilter = document.getElementById("regionFilter");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");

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

let countries = [];
let attractionImages = [];

// Get saved favourites from LocalStorage
function getFavourites() {
    return JSON.parse(localStorage.getItem("favourites")) || [];
}

// Apply search and region filters
function applyFilters() {
    const searchText = searchInput.value.toLowerCase();
    const selectedRegion = regionFilter.value;

    const filteredCountries = countries.filter(country => {
        const matchesSearch = country.name.common
            .toLowerCase()
            .includes(searchText);

        const matchesRegion =
            selectedRegion === "all" ||
            country.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    displayCountries(filteredCountries);
}

// Add or remove a favourite country
function toggleFavourite(countryCode) {
    let favourites = getFavourites();

    if (favourites.includes(countryCode)) {
        favourites = favourites.filter(code => code !== countryCode);
    } else {
        favourites.push(countryCode);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));

    applyFilters();
}

// Search Wikimedia Commons for an attraction photo
async function getAttractionImage(attraction, countryName) {
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: `${attraction} ${countryName}`,
        gsrnamespace: "6",
        gsrlimit: "1",
        prop: "imageinfo",
        iiprop: "url|extmetadata",
        iiurlwidth: "600",
        iiextmetadatafilter: "Artist|LicenseShortName",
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

    const imageInfo = pages[0].imageinfo[0];

    return {
        imageUrl: imageInfo.thumburl || imageInfo.url
    };
}

// Display country cards
function displayCountries(countryList) {
    countryContainer.innerHTML = "";

   if (countryList.length === 0) {
    countryContainer.innerHTML =
        "<p class='empty-message'>No countries found. Try another search or region.</p>";
    return;
}

    const favourites = getFavourites();

    countryList.forEach(country => {
        const attraction = selectedCountries[country.cca2];
        const imageData = attractionImages[country.cca2];

        const card = document.createElement("article");
        card.className = "country-card";

        const image = document.createElement("img");
        image.className = "country-image";
        image.alt = `${attraction} in ${country.name.common}`;

        if (imageData) {
            image.src = imageData.imageUrl;
        }

        const info = document.createElement("div");
        info.className = "country-info";

        const title = document.createElement("h2");
        title.textContent = country.name.common;

        const attractionText = document.createElement("p");
        attractionText.textContent = `Attraction: ${attraction}`;

        const capitalText = document.createElement("p");
        capitalText.textContent =
            `Capital: ${country.capital || "Not available"}`;

        const regionText = document.createElement("p");
        regionText.textContent =
            `Region: ${country.region || "Not available"}`;

        info.append(title, attractionText, capitalText, regionText);

        const favoriteButton = document.createElement("button");
        favoriteButton.className = "favorite-button";

        favoriteButton.textContent = favourites.includes(country.cca2)
            ? "♥ Remove from Favourites"
            : "♡ Add to Favourites";

        favoriteButton.addEventListener("click", () => {
            toggleFavourite(country.cca2);
        });

        card.append(image, info, favoriteButton);
        countryContainer.appendChild(card);
    });
}

// Load countries and their photos
async function loadCountries() {
    try {
        loadingMessage.style.display = "block";
        loadingMessage.textContent = "Loading countries and photos...";
        errorMessage.textContent = "";

        const allCountries = await getCountries();

        countries = allCountries
            .filter(country => selectedCountries[country.cca2])
            .sort((a, b) =>
                a.name.common.localeCompare(b.name.common)
            );

        for (const country of countries) {
            try {
                attractionImages[country.cca2] =
                    await getAttractionImage(
                        selectedCountries[country.cca2],
                        country.name.common
                    );
            } catch (imageError) {
                console.error(
                    `Photo error for ${country.name.common}:`,
                    imageError
                );
                attractionImages[country.cca2] = null;
            }
        }

        applyFilters();

    } catch (error) {
        console.error("Loading error:", error);
        errorMessage.textContent =
            "Unable to load country information. Please try again.";
    } finally {
        loadingMessage.style.display = "none";
    }
}

// Search countries
searchInput.addEventListener("input", applyFilters);

// Filter countries by region
regionFilter.addEventListener("change", applyFilters);

loadCountries();
