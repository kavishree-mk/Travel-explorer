
const API_URL = "https://countries.dev/countries";

async function getCountries() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch country data");
        }

        const data = await response.json();

        return data.map(country => ({
            ...country,
            cca2: country.alpha2Code,
            name: {
                common: country.name
            }
        }));

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}
