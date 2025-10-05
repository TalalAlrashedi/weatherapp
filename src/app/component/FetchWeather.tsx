export default async function FetchWeather(
  city?: string,
  lat?: number,
  lon?: number
) {
  let url = "";
  if (lat !== undefined && lon !== undefined) {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&lang=ar&appid=${process.env.NEXT_PUBLIC_WEATHER_API}`;
  } else if (city) {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&lang=ar&appid=${process.env.NEXT_PUBLIC_WEATHER_API}`;
  } else {
    throw new Error("يجب تحديد المدينة أو الإحداثيات!");
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw error;
  }
}
