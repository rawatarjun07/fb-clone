// Define the API URL
const CountriesUrl = "https://restcountries.com/v3.1/all?fields=name,flags";

/**
 *  To fetch countries data from the API
 */
function loadCountries() {
    const xhttp = new XMLHttpRequest();

    xhttp.onload = function () {
        if (xhttp.status === 200) {
            renderCountries(JSON.parse(xhttp.responseText));
        } else {
            console.error("Error fetching countries data:", xhttp.statusText);
        }
    };

    xhttp.onerror = function () {
        console.error("Error fetching countries data");
    };

    xhttp.open("GET", CountriesUrl);
    xhttp.send();
}


/**
 * Function to render countries data in the table
 * @param {Array} countries - Array of country objects
 */
function renderCountries(countries) {
    const elCountriesTableBody = document.getElementById("countriesTableBody");

    countries.forEach(country => {
        const row = document.createElement("tr");
        row.innerHTML = `
       <td>${country.name.common}</td>
       <td>${country.name.official}</td>
       <td><img src="${country.flags.svg}" alt="${country.name.common} flag" height="30"></td>
     `;
        elCountriesTableBody.appendChild(row);
    });
}

// Load countries when the page loads
document.addEventListener("DOMContentLoaded", function () {
    loadCountries();
});

const BaseUrl = "http://localhost:3000";

// Function to fetch address from backend server
function getAddress(latitude, longitude) {
  const url = `${BaseUrl}/location?lat=${latitude}&lng=${longitude}`;
  fetch(url)
    .then(response => response.json())
    .then((location) => {
      renderLocation(location);
    })
    .catch(error => console.error('Error fetching address:', error));
}

function renderLocation(location) {
  document.getElementById('address').textContent = location.address;
}

// Get user's current position
function getUserLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      getAddress(latitude, longitude);
    }, error => {
      console.error('Error getting location:', error);
    });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

// Call function to get and display user's address
getUserLocation();

// Example logout function 
function logout() {
    localStorage.removeItem('');
    window.location.href = 'login.html';
}