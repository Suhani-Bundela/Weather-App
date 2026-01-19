import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import "./SearchBox.css";

function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_Key = "281b2bffb10520065ff7d9209f6f9eb7";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_Key}&units=metric`,
      );
      let jsonResponse = await response.json();
      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };
      console.log(result);
      return result;
    } catch (err) {
      setError(true);
    }
  };
  let handleChange = (e) => {
    setCity(e.target.value);
  };
  let handleSubmit = async (e) => {
    try {
      e.preventDefault();
      console.log(city);
      setCity("");
      if (error) {
        setError(false);
      }
      let newInfo = await getWeatherInfo();
      updateInfo(newInfo);
    } catch (err) {
      throw err;
    }
  };

  return (
    <div className="SearchBox">
      <h2>Search for city</h2>

      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City"
          variant="outlined"
          value={city}
          onChange={handleChange}
          required
        />
        <br></br>
        <br></br>
        <Button id="button" variant="contained" type="submit">
          Search
        </Button>
        {error && <h2 style={{ color: "red" }}>No such place exists!!</h2>}
      </form>
    </div>
  );
}

export default SearchBox;
