import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css"
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({ info }) {

    const INIT_URL =
        "https://media.istockphoto.com/id/1231763508/photo/beijing-liangmaqiao-skyline.jpg?s=612x612&w=0&k=20&c=mDomSfmXZWn2D2Ns05ISg2IkhhmC9GFytkxBI78EJkQ=";

        const HOT_URL = "https://media.istockphoto.com/id/1254065595/photo/hot-summer-or-heat-wave-background.jpg?s=612x612&w=0&k=20&c=wp60t_1SUG9qDTxzAJwvfZYlLVAiu9r737F_nvtOSPA=";
        const COLD_URL = "https://media.istockphoto.com/id/1064083590/photo/winter-scene-snowfall-in-the-woods.jpg?s=612x612&w=0&k=20&c=kd6nj0qZXWehxJKDKIEKgrkc4jaGGgolRs_ReWftJyE=";
        const RAIN_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=612x612&w=0&k=20&c=lNvbIw1wReb-owe7_rMgW8lZz1zElqs5BOY1AZhyRXs=";

    return (
        <div className="InfoBox">
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={info.humidity> 80 
                            ? RAIN_URL 
                            : info.temp > 15 
                            ? HOT_URL : COLD_URL
                        }
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}&nbsp;
                            {info.humidity > 80 ? 
                            <ThunderstormIcon /> : 
                            info.temp > 15 ? 
                            <SunnyIcon /> : 
                            <AcUnitIcon />}
                        </Typography>
                        <Typography variant="body2" color='text.secondary' component={"span"}>
                            <div>Temperature = {info.temp}&deg;C</div>
                            <div>Humidity = {info.humidity}</div>
                            <p>Min Temp ={info.tempMin}&deg;C </p>
                            <p>Max Temp ={info.tempMax}&deg;C </p>
                            <p>The weather can be is described as <i>{info.weather}</i> and feels like ={info.feelslike}&deg;C </p>
                        </Typography>
                    </CardContent>

                </Card>
            </div>
        </div>
    )
}