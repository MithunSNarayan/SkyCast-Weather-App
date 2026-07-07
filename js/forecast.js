const API_KEY = "YOUR_API_KEY_HERE";

const getCity = async (city) => {

    const baseURL =
        "https://dataservice.accuweather.com/locations/v1/cities/search";

    const query = `?apikey=${API_KEY}&q=${city}`;

    const response = await fetch(baseURL + query);

    if (!response.ok) {
        throw new Error("Unable to fetch city information");
    }

    const cityData = await response.json();

    if (cityData.length === 0) {
        throw new Error("City not found");
    }

    return cityData[0];
};


const getWeather = async (cityKey) => {

    const baseURL =
        "https://dataservice.accuweather.com/currentconditions/v1/";

    const query = `${cityKey}?apikey=${API_KEY}`;

    const response = await fetch(baseURL + query);

    if (!response.ok) {
        throw new Error("Unable to fetch weather information");
    }

    const weatherData = await response.json();

    return weatherData[0];
};