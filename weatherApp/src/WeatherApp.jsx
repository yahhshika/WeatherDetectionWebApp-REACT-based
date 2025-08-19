import WeatherInfo from "./WeatherInfo";
import ShowWeatherCard from "./ShowWeather";
import { useState } from "react";

export default function WeatherApp(){

    let [weatherInfo, setWeatherInfo] = useState( {
        city: "Delhi",
        feels_like: 3.75,
        humidity: 71,
        temp: 5.99,
        temp_max: 5.99,
        temp_min:5.99,
        weather: "broken clouds"
    })
    let updateWeatherInfo = (newWeatherInfo)=>{
        setWeatherInfo(newWeatherInfo);
    }
    return (<>
    <WeatherInfo updateWeatherInfo={updateWeatherInfo}/>
    <ShowWeatherCard weatherInfo={weatherInfo}/>
    </>)
}