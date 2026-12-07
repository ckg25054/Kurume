// ボタンと移動先の要素を取得
    const button = document.getElementById('scroll-trigger');
    const target = document.getElementById('target-destination');

    // ボタンがクリックされた時の処理
    button.addEventListener('click', () => {
      target.scrollIntoView({
        behavior: 'smooth', // 動きを滑らかにする
        block: 'start'      // 要素の「上端」が画面の上端に合うように配置
      });
    });

    // 天気コードを日本語に変換
function getWeather(code) {
    if (code === 0) return ["☀️", "快晴"];
    if (code <= 2) return ["🌤️", "晴れ"];
    if (code === 3) return ["☁️", "くもり"];
    if (code <= 48) return ["🌫️", "霧"];
    if (code <= 67) return ["🌧️", "雨"];
    if (code <= 77) return ["❄️", "雪"];
    if (code <= 82) return ["🌦️", "にわか雨"];
    if (code <= 86) return ["🌨️", "にわか雪"];
    if (code <= 99) return ["⛈️", "雷雨"];
    return ["☁️", "不明"];
}

// 久留米市の天気を取得
async function loadWeather() {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=33.3193&longitude=130.5084&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia%2FTokyo&forecast_days=3";

    try {
        const response = await fetch(url);
        const data = await response.json();

        const current = data.current;
        const weather = getWeather(current.weather_code);

        document.getElementById("weather-icon").textContent = weather[0];
        document.getElementById("weather-text").textContent = weather[1];
        document.getElementById("temperature").textContent =
            Math.round(current.temperature_2m);
        document.getElementById("feels-like").textContent =
            Math.round(current.apparent_temperature);
        document.getElementById("humidity").textContent =
            current.relative_humidity_2m;
        document.getElementById("wind-speed").textContent =
            current.wind_speed_10m;

        const forecast = data.daily;
        const list = document.getElementById("forecast-list");

        list.innerHTML = "";

        forecast.time.forEach((date, index) => {
            const weather = getWeather(forecast.weather_code[index]);

            list.innerHTML += `
                <div class="forecast-item">
                    <p>${date.slice(5).replace("-", "/")}</p>
                    <p class="forecast-icon">${weather[0]}</p>
                    <p>${weather[1]}</p>
                    <p>最高 ${Math.round(forecast.temperature_2m_max[index])}℃</p>
                    <p>最低 ${Math.round(forecast.temperature_2m_min[index])}℃</p>
                </div>
            `;
        });

    } catch (error) {
        document.getElementById("weather-text").textContent =
            "天気情報を取得できませんでした。";
        document.getElementById("forecast-list").textContent =
            "天気予報を表示できません。";
    }
}

loadWeather();