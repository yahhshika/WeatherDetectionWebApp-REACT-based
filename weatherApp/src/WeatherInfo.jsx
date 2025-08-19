import TextField from '@mui/material/TextField';
import SendIcon from '@mui/icons-material/Send';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import "./WeatherInfo.css"
import { useState, useEffect } from 'react';

export default function WeatherInfo({updateWeatherInfo}){
    // let geoAPI = "https://api.openweathermap.org/geo/1.0/direct";
    let weatherAPI = "https://api.openweathermap.org/data/2.5/weather" 

   
    
    let APIkey = "32904ea2f5814e625f5551f809cad391";
    let[city, setCity] = useState("");
    let[isError, setError] = useState(false);
    // let[coordinates, setCordinates] = useState({lat:28.6517178, lon:77.2219388});


    let onChangeHandler = (event)=>{
        setCity(event.target.value);
    }

    let getWeatherDirectly = async()=>{
        try{

            let response = await fetch(`${weatherAPI}?q=${city}&appid=${APIkey}&units=metric`);
            let jsonRes = await response.json();
            // console.log(jsonRes);
    
            let result = {
                city: `${city}`,
                feels_like: jsonRes.main.feels_like,
                temp: jsonRes.main.temp,
                temp_max: jsonRes.main.temp_max,
                temp_min: jsonRes.main.temp_min,
                humidity: jsonRes.main.humidity,
                weather: jsonRes.weather[0].description
            };
        
            return result;
        }catch(e){
            throw e;
        }
    }

    useEffect(()=>{
        async function firstInfo(){
            try{

                let response = await fetch(`${weatherAPI}?q=Mumbai&appid=${APIkey}&units=metric`);
                let jsonRes = await response.json();
                let result = {
                    city: "Mumbai",
                    feels_like: jsonRes.main.feels_like,
                    temp: jsonRes.main.temp,
                    temp_max: jsonRes.main.temp_max,
                    temp_min: jsonRes.main.temp_min,
                    humidity: jsonRes.main.humidity,
                    weather: jsonRes.weather[0].description
                };
                updateWeatherInfo(result);
            }catch(e){
                setError(false);
            }

        }
        firstInfo();

    },[]);
    // GOECODING AND PASSING THE COORDINATES FOR THE WEATHER INFO: 
     //you actually do not need to do geocoding, weatherAPI generates responses directly using the city name also, although it is not mentioned in the official website of https://openweathermap.org/
    // let getGeozCoding = async()=>{
    //     // let response = await fetch(`${geoAPI}?q=${city}&appid=${APIkey}`);
    //     
    //     let jsonRes = await response.json();
    //     console.log(jsonRes[0].lat);
    //     // console.log(jsonRes[0].lon);
    //     // let newCoords = {lat: jsonRes[0].lat, lon: jsonRes[0].lon}
    //     // setCordinates(newCoords);
    //     // getWeather(newCoords);

    // }

    // let getWeather = async(coords)=>{
    //     let response = await fetch(`${weatherAPI}?lat=${coords.lat}&lon=${coords.lon}&appid=${APIkey}&units=metric`);
    //     let jsonRes = await response.json();
    //     console.log("printing weather info:");
    //     console.log(jsonRes);
    // }



    let onSubmitHandler =async (event)=>{
        try{

            event.preventDefault();
            // console.log(city);
            let res = await getWeatherDirectly();
            updateWeatherInfo(res);
            setCity("");
            setError(false);
        }catch(e){
            setError(true);
        }
    }

    return (<>
    <div className="search">
        <h2>Search For The Weather</h2>
        <form action="" onSubmit={onSubmitHandler}>

            <TextField id="outlined-basic" label="City/State/Country" variant="outlined" required value={city} onChange={onChangeHandler}/> <br /><br />
            <Button variant="contained" endIcon={<SendIcon />} type='submit'>
                Get Weather
            </Button>
        </form> <br /><br />
        {isError && <Alert severity="error">No such place found!</Alert>}
    </div>
    
    
    
    </>)
}