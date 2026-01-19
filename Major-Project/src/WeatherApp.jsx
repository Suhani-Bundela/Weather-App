import { useState } from 'react';
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import "./WeatherApp.css";


export default function  WeatherApp(){

    const[weatherInfo,setWeatherInfo]=useState({
        city: "Indore",
        feelsLike: 23.87,
        humidity: 50,
        temp: 24.1,
        tempMax: 24.1,
        tempMin: 24.1,
        weather: "clear sky",

    });
    let updateInfo=(newInfo)=>{
        setWeatherInfo(newInfo);

    }
    return(
        <div >
            <h2 id="heading">Weather App by @<i>Suhani Bundela</i></h2>
            <SearchBox updateInfo={updateInfo}/>
           {weatherInfo && <InfoBox info={weatherInfo}/>}
        </div>
    )


}