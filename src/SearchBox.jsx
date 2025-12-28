import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css"
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "75b508c4411d9710286318f42f68caf5";


    let handleChange = (event) => {
        setCity(event.target.value);

    }

    let getWeatherInfo = async () => {
        try {

            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)

            let jsonresponse = await response.json()
            console.log(jsonresponse) 
            let result = {
                city: city,
                humidity: jsonresponse.main.humidity,
                temp: jsonresponse.main.temp,
                tempMin: jsonresponse.main.temp_min,
                tempMax: jsonresponse.main.temp_max,
                weather: jsonresponse.weather[0].description,
            };
            console.log(result)
            return result;

        } catch (err) {
            throw err;
        }

    };


    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city)
            setCity("");
            let newinfo = await getWeatherInfo();
            updateInfo(newinfo);
            setError(false)

        } catch (err) {
            setError(true);
        }

    }


    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handleChange} />
                <br></br>
                <br></br>
                <Button variant='contained' type='submit'>Search</Button>
                {error && <p style={{ color: "red" }}>No such place exists</p>}
            </form>

        </div>
    )
}