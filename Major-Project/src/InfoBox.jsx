import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit'; //cold
import ThunderstormIcon from '@mui/icons-material/Thunderstorm'; //rain
import SunnyIcon from '@mui/icons-material/Sunny'; //hot


export default function InfoBox({info}) {

    const init_url = "https://media.istockphoto.com/id/1034713160/photo/woman-standing-in-the-rain-under-her-umbrella.jpg?s=1024x1024&w=is&k=20&c=ELRkjeGmS3uM0MH6W1Nd9kqV_PkDE1F_S9gVqas2u7o="
    
    const hot_url="https://plus.unsplash.com/premium_photo-1698342931398-84352ce5ca20?q=80&w=2033&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const rainy_url="https://images.unsplash.com/photo-1501691223387-dd0500403074?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const cold_url="https://images.unsplash.com/photo-1767992225666-e483dcfba7a4?q=80&w=1019&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    
    
    
    // let info = {
    //     city: "Indore",
    //     feelsLike: 23.87,
    //     humidity: 50,
    //     temp: 24.1,
    //     tempMax: 24.1,
    //     tempMin: 24.1,
    //     weather: "clear sky",
    // };
    return (
        <div className="InfoBox">
            {/* <h1>Weather Information of {info.city}</h1> */}
            <div class="cardContainer">
                   <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity > 80 ? rainy_url :info.temp > 15 ? hot_url : cold_url}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} {info.humidity > 80 ? <ThunderstormIcon/> :info.temp > 15 ?  <SunnyIcon/>: <AcUnitIcon/>}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                        <div>Temp = {info.temp}&deg;C</div>
                        
                        <div>TempMax = {info.tempMax}&deg;C</div>
                        <div>TempMin = {info.tempMin}&deg;C</div>
                        <div>Humidity = {info.humidity}&deg;C</div>
                        <div>The weather can be described as <b>{info.weather}</b> and feels like {info.feelsLike}&deg;C</div>

                    </Typography>
                </CardContent>

            </Card>

            </div>
         




        </div>

    )
}