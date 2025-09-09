import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

// Material UI Icons
import WbSunnyIcon from "@mui/icons-material/WbSunny";   // Hot / Sunny
import AcUnitIcon from "@mui/icons-material/AcUnit";     // Cold
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';  // Rainy
import CloudIcon from "@mui/icons-material/Cloud";       // Cloudy

export default function InfoBox({ info }) {
  // Background images
  const HOT_URL =
    "https://images.unsplash.com/photo-1635731943958-22b01b0de159?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0";
  const COLD_URL =
    "https://images.unsplash.com/photo-1528191710846-99b8717a2830?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const RAIN_URL =
    "https://images.unsplash.com/photo-1434118489318-42a0e62c6235?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const CLOUD_URL =
    "https://plus.unsplash.com/premium_photo-1673651378047-88a654e7a9b4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  // Choose background + icon based on weather
  let weatherIcon;
  let bgImage;

  const desc = info.weather.toLowerCase();
  const temp = info.temp;
  const humidity = info.humidity;

  // Rainy weather
  if (desc.includes("rain")) {
    weatherIcon = <ThunderstormIcon fontSize="small" sx={{ color: "skyblue" }} />;
    bgImage = RAIN_URL;

  // Cold weather (temperature below 5°C)
  } else if (temp < 5) {
    weatherIcon = <AcUnitIcon fontSize="small" sx={{ color: "lightblue" }} />;
    bgImage = COLD_URL;

  // Cloudy weather OR high humidity (>= 80%)
  } else if (desc.includes("cloud") || humidity >= 80) {
    weatherIcon = <CloudIcon fontSize="small" sx={{ color: "gray" }} />;
    bgImage = CLOUD_URL;

  // Hot / clear weather (everything else)
  } else {
    weatherIcon = <WbSunnyIcon fontSize="small" sx={{ color: "orange" }} />;
    bgImage = HOT_URL;
  }


  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345, borderRadius: 3, boxShadow: 3 }}>
          <CardMedia sx={{ height: 140 }} image={bgImage} title="Weather Image" />

          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city} {weatherIcon}
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              <p>🌡 Temperature: {info.temp}&deg;C</p>
              <p>💧 Humidity: {info.humidity}%</p>
              <p>🔻 Min Temp: {info.temp_min}&deg;C</p>
              <p>🔺 Max Temp: {info.temp_max}&deg;C</p>
              <p>
                🌥 Weather: <i>{info.weather}</i> <br />
                (Feels like {info.feels_like}&deg;C)
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
