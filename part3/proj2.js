document.addEventListener('DOMContentLoaded',()=>{
    const weatherResult=document.getElementById("weather-result");
    const weatherBtn=document.getElementById("add-weather-btn");
    const weatherInput=document.getElementById("weather-input");

    weatherBtn.addEventListener('click',async ()=>{
        const city=weatherInput.value.trim();
        if(city==="") {
            weatherResult.textContent="Please enter a city name.";
            return;
        }
        try{
            const apiKey="a5ffeb172552674b46f039e47e2e7f40";
            const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
            const response=await fetch(url);
            if(!response.ok){
                throw new Error("city not found");
            }
            const data=await response.json();

             weatherResult.innerHTML = `
                <h2>${data.name}</h2>
                <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
                <p><strong>Weather:</strong> ${data.weather[0].main}</p>
            `;

        }catch(error){
            weatherResult.textContent="ERROR: "+error.message;        
        }

    })
})