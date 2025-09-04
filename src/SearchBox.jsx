import React, { useState } from "react";
export default function SearchBox({updateWeatherInfo}){
    const[city, setCity] = useState("");
     const[error, setError] = useState(false);
    const API_URL= "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "32d690ff250cdd5127dba548608693eb";
    let getWeatherInfo = async() => {
        try{let response=  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`); 
      let jsonResponse = await response.json();
      let results = {
        city :jsonResponse.name,
        country :jsonResponse.sys.country,
        temp :jsonResponse.main.temp,
        temp_min :jsonResponse.main.temp_min,
        temp_max :jsonResponse.main.temp_max,
        humidity :jsonResponse.main.humidity,
        feelslike :jsonResponse.main.feelslike,
        weather :jsonResponse.weather[0].description
    };
      console.log(jsonResponse);
      return results;
    }catch(error){
        throw error;
    }
};
   let handleInputChange = (e) => {
        setCity(e.target.value);
    }
    let handleSubmit = async (e) => {
        try{e.preventDefault();
        console.log(city);
        setCity("");
         let info = await getWeatherInfo();
         updateWeatherInfo(info);}
            catch(error){
                setError("City Not Found");
            }
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="city">City</label>
                <input type="text" required value={city} id="city" onChange={handleInputChange}/>
                <br /><br />
                <button type="submit">Search</button>
                {error && <p style={{color:"red"}}>{error}</p> }
            </form>
        </div>
    );
} 