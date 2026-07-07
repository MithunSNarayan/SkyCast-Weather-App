const form = document.querySelector('.form');
const card = document.querySelector('.card');
const time = document.querySelector('.time');
const icon = document.querySelector('.icon img');
const details = document.querySelector('.details');
const searchInput = document.querySelector('.search');

const updateDetails = (data) => {

    const { cityDets, weatherDets } = data;

    details.innerHTML = `
        <h2 class="h2 city">${cityDets.EnglishName}</h2>

        <h3 class="h3 condition">
            ${weatherDets.WeatherText}
        </h3>

        <div class="temperature">
            <span>${weatherDets.Temperature.Metric.Value}</span>
            <span>&deg;C</span>
        </div>
    `;

    const iconNumber = weatherDets.WeatherIcon;

    icon.setAttribute(
        'src',
        `img/icons/${iconNumber}.svg`
    );

    icon.setAttribute(
        'alt',
        weatherDets.WeatherText
    );

    const timeSource = weatherDets.IsDayTime
        ? 'img/day.svg'
        : 'img/night.svg';

    time.setAttribute('src', timeSource);

    card.classList.remove('d-none');
};


const getWeatherDetails = async (city) => {

    const cityDets = await getCity(city);

    const weatherDets = await getWeather(cityDets.Key);

    return {
        cityDets,
        weatherDets
    };
};


form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const city = searchInput.value.trim();

    if (city === '') {
        alert('Please enter a city name');
        return;
    }

    searchInput.disabled = true;
    searchInput.placeholder = 'Loading weather...';

    try {

        const data = await getWeatherDetails(city);

        updateDetails(data);

        form.reset();

    } catch (error) {

        console.error(error);

        alert(
            'Unable to find weather information. Please check the city name and try again.'
        );

    } finally {

        searchInput.disabled = false;
        searchInput.placeholder = 'Example: Mysore';
        searchInput.focus();
    }
});