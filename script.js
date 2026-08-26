// State
let userLinks = JSON.parse(localStorage.getItem('tab_shortcuts')) || [
  { title: 'GitHub', href: 'https://github.com' },
  { title: 'YouTube', href: 'https://youtube.com' },
  { title: 'ChatGPT', href: 'https://chatgpt.com' }
];

document.addEventListener('DOMContentLoaded', () => {
  startRealtimeClock();
  fetchCurrentWeather();
  renderBookmarks();
  attachEvents();
});

// Precise Time Tracker
function startRealtimeClock() {
  const clockElement = document.getElementById('clock-display');
  const greetingElement = document.getElementById('greeting-text');
  const dateElement = document.getElementById('date-box');

  function update() {
    const now = new Date();
    
    // Exact HH:MM:SS format
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;

    // Dynamic greeting
    const currentHour = now.getHours();
    if (currentHour < 12) {
      greetingElement.textContent = 'Good Morning';
    } else if (currentHour < 18) {
      greetingElement.textContent = 'Good Afternoon';
    } else {
      greetingElement.textContent = 'Good Evening';
    }

    // Dynamic Date
    const dateOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('en-US', dateOptions);
  }

  update();
  setInterval(update, 1000);
}

// Weather fetching with IP fallback
async function fetchCurrentWeather() {
  const weatherText = document.getElementById('weather-text');
  const weatherIcon = document.getElementById('weather-icon');

  async function getWeatherByCoords(lat, lon) {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
      const data = await response.json();
      
      const temp = Math.round(data.current_weather.temperature);
      const code = data.current_weather.weathercode;
      
      weatherText.textContent = `${temp}°C`;
      weatherIcon.textContent = getWeatherSymbol(code);
    } catch (err) {
      weatherText.textContent = 'Weather Unavailable';
    }
  }

  // Helper for weather codes
  function getWeatherSymbol(code) {
    if (code === 0) return '☀️';
    if (code >= 1 && code <= 3) return '⛅';
    if (code >= 45 && code <= 48) return '🌫️';
    if (code >= 51 && code <= 67) return '🌧️';
    if (code >= 71 && code <= 77) return '❄️';
    if (code >= 95) return '🌩️';
    return '🌤️';
  }

  // Try browser geolocation first
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => getWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
      async () => {
        // Fallback to IP location if permission denied
        try {
          const ipRes = await fetch('https://ipapi.co/json/');
          const ipData = await ipRes.json();
          getWeatherByCoords(ipData.latitude, ipData.longitude);
        } catch {
          weatherText.textContent = 'Location Blocked';
        }
      }
    );
  } else {
    weatherText.textContent = 'Geo Not Supported';
  }
}

function renderBookmarks() {
  const grid = document.getElementById('bookmarks-container');
  grid.innerHTML = '';

  userLinks.forEach((item) => {
    const a = document.createElement('a');
    a.href = item.href;
    a.className = 'bookmark-tile';
    a.target = '_blank';
    a.textContent = item.title;
    grid.appendChild(a);
  });
}

function attachEvents() {
  const modal = document.getElementById('modal-overlay');
  const openBtn = document.getElementById('add-link-btn');
  const cancelBtn = document.getElementById('btn-cancel-link');
  const saveBtn = document.getElementById('btn-save-link');

  openBtn.addEventListener('click', () => modal.classList.remove('hidden'));
  cancelBtn.addEventListener('click', () => modal.classList.add('hidden'));

  saveBtn.addEventListener('click', () => {
    const titleVal = document.getElementById('shortcut-title').value.trim();
    const hrefVal = document.getElementById('shortcut-href').value.trim();

    if (titleVal && hrefVal) {
      const formattedHref = hrefVal.startsWith('http') ? hrefVal : `https://${hrefVal}`;
      userLinks.push({ title: titleVal, href: formattedHref });
      localStorage.setItem('tab_shortcuts', JSON.stringify(userLinks));
      renderBookmarks();

      document.getElementById('shortcut-title').value = '';
      document.getElementById('shortcut-href').value = '';
      modal.classList.add('hidden');
    }
  });
}
