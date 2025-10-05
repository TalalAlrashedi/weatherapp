"use client";

import FetchWeather from "./component/FetchWeather";
import { useState } from "react";
import { CardWeather } from "./component/CardWeather";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!city) return setError("الرجاء إدخال اسم المدينة!");

    setLoading(true);
    setError(null);
    try {
      const data = await FetchWeather(city);
      setWeather(data);
    } catch (error) {
      setError("الرجاء التحقق من اسم المدينة والمحاولة مرة أخرى.");
      console.error(error);
      setWeather(null);
    }

    setLoading(false);
  };

  // دالة لتحديد الموقع الجغرافي
  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert("المتصفح الخاص بك لا يدعم تحديد الموقع!");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const data = await FetchWeather("", latitude, longitude);
          setWeather(data);
          setError(null);
        } catch (error) {
          console.error(error);
          alert("حدث خطأ أثناء جلب الطقس لموقعك.");
        }
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        if (error.code === 1) {
          // PERMISSION_DENIED
          alert("لم يتم السماح بالوصول لموقعك.");
        } else {
          alert("لم نتمكن من الحصول على موقعك.");
        }
        console.error(error);
      }
    );
  };

  return (
    <div className="flex lg:min-h-screen py-3 flex-col justify-center mt-5 items-center text-gray-600">
      <div className="text-center p-4 mb-1">
        <h1 className="text-4xl font-bold text-[var(--text-color)]">
          تطبيق الطقس
        </h1>
        <p className="text-center text-[var(--text-color)]">
          احصل على معلومات الطقس لأي مدينة في العالم
        </p>
      </div>
      <CardWeather
        loading={loading}
        city={city}
        setCity={setCity}
        handleSearch={handleSearch}
        handleGeolocation={handleGeolocation} // تمرير الدالة لمكون CardWeather
        weather={weather}
        error={error}
      />
    </div>
  );
}
