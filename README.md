# SkyCast Weather App

SkyCast is a responsive weather web application that allows users to search for a city and view its current weather information.

The application fetches real-time weather data using the AccuWeather API and displays the city name, weather condition, temperature, weather icon, and day/night background.

## Features

- Search weather information by city name
- Displays current temperature in Celsius
- Shows current weather conditions
- Dynamic weather icons
- Dynamic day and night backgrounds
- Responsive user interface
- Error handling for invalid city searches
- Loading feedback while fetching weather data

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- Async/Await
- AccuWeather API
- Git
- GitHub

## Project Structure

SkyCast-Weather-App/

- css/
  - styles.css
- img/
  - icons/
  - day.svg
  - night.svg
- js/
  - app.js
  - forecast.js
- index.html
- README.md

## How It Works

1. The user enters a city name.
2. The application searches for the city using the AccuWeather Locations API.
3. The city key is retrieved.
4. The application uses the city key to request current weather information.
5. The weather data is displayed dynamically on the webpage.

## API Setup

This project uses the AccuWeather API.

To run the project:

1. Create an account on the AccuWeather Developer Portal.
2. Generate your own API key.
3. Open `js/forecast.js`.
4. Replace:

`YOUR_API_KEY_HERE`

with your own API key.

Do not upload your private API key to a public GitHub repository.

## Running the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Add your AccuWeather API key.
4. Open `index.html` using Live Server.
5. Enter a city name to view the current weather.

## Future Improvements

- Add a 5-day weather forecast
- Add humidity and wind speed information
- Add geolocation support
- Add Celsius and Fahrenheit conversion
- Improve API key security using a backend server

## Author

**Mithun S Narayan**

MCA Student | Aspiring Java Full Stack Developer

## Project Status

The project is functional and open for future improvements.