import { useState } from 'react';
import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import "./ShowWeather.css";
import Typography from '@mui/material/Typography';

export default function ShowWeatherCard({weatherInfo}) {
    let sunshinyDayimg = "https://images.unsplash.com/photo-1706181979333-61ce0a99dfd9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let rainyDayImg = "https://images.unsplash.com/photo-1428592953211-077101b2021b?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    let coldDayImg = "https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?q=80&w=1897&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    let clearWeatherImg = "https://plus.unsplash.com/premium_photo-1681338144515-5a463252a0ec?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    
  return (
    <div className="outerCover" >

    <Card sx={{ width: 345 }} style={{margin: "10px"}}>
      <CardMedia
        sx={{ height: 140 }}
        image={weatherInfo.humidity>80?rainyDayImg: weatherInfo.temp>20&& weatherInfo.temp<35? clearWeatherImg : weatherInfo.temp>=35? sunshinyDayimg : coldDayImg}
        title="green iguana"
      />
      
      <CardContent >
        <Typography gutterBottom variant="h5" component="div">
          {weatherInfo.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"div"} >
          {
            Object.entries(weatherInfo).map(([key, value])=>(
                
              key !== "city" && <p key={key}> {key}: {value} </p> 
                  

            ))
          }
          
        </Typography>
      </CardContent>
    
    </Card>
    </div>
  );
}