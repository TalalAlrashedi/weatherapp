"use client";

import React from "react";
import ThemeToggle from "./ThemeToggle";

export function CardWeather({
  city,
  setCity,
  weather,
  handleSearch,
  loading,
  handleGeolocation,
  error,
}) {
  const tempC = weather ? Math.round(weather.main.temp - 273.15) : null;
  const windKmh = weather ? (weather.wind.speed * 3.6).toFixed(1) : null;

  const renderContent = () => {
    if (loading)
      return (
        <div className="flex flex-col items-center justify-center gap-4 min-h-[300px]">
          <div className="w-16 h-16 border-4 border-t-4 border-gray-200 border-t-teal-500 rounded-full animate-spin"></div>
          <p className="text-2xl mt-4 text-[var(--text-color)]">
            جاري التحميل...
          </p>
        </div>
      );

    if (error)
      return (
        <div className="text-center font-semibold p-8 text-[var(--text-color)]">
          {error}
        </div>
      );

    if (weather)
      return (
        <div className="flex flex-col items-center justify-center text-center p-6">
          <h1 className="text-7xl font-bold my-4 text-[var(--text-color)]">
            {tempC}°C
          </h1>
          <p className="text-3xl text-[var(--text-color)]">
            {weather.name}, {weather.sys.country}
          </p>
          <p className="text-xl capitalize text-[var(--text-color)]">
            {weather.weather[0].description}
          </p>

          <div className="w-full border-t border-gray-300 my-8"></div>
          <div className="w-full grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-semibold text-[var(--text-color)]">
                {windKmh}
              </p>
              <p className="text-sm text-[var(--text-color)]">كم/س</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[var(--text-color)]">
                {weather.main.humidity}%
              </p>
              <p className="text-sm text-[var(--text-color)]">الرطوبة</p>
            </div>
          </div>
        </div>
      );

    return (
      <div className="flex flex-col items-center justify-center text-center h-full text-[var(--text-color)]">
        <p className="mt-4 text-xl">اكتشف حالة الطقس في مدينتك</p>
        <img
          src="/weather1.svg"
          alt="Weather illustration"
          className="w-80 h-80"
        />
      </div>
    );
  };

  return (
    <main className="bg w-full flex items-center justify-center font-sans">
      <div className="max-w-4xl min-h-[70vh] bg-[var(--color-background)] rounded-2xl shadow-xl overflow-hidden  ">
        <div className="flex justify-end items-center p-2 gap-3 ">
          <ThemeToggle />
          <h3 className="text-[var(--text-color)]">تغيير الثيم</h3>
        </div>

        <div className="grid grid-cols-1  md:grid-cols-3 h-full">
          {/* Left Panel: Search and Controls */}

          <div className="col-span-1 p-6 flex flex-col justify-between ">
            <div className="col-span-1 p-6 flex flex-col justify-between">
              <div className="flex justify-center items-center mb-4">
                <h2 className="text-2xl font-bold text-[var(--text-color)] ">
                  الطقس الآن
                </h2>
              </div>

              <div className="flex w-full shadow-sm ">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="ادخل اسم المدينة"
                  className="w-100 p-3 rounded-l-xl  outline-none text-right text-[var(--text-color)] placeholder:text-[var(--text-color)] "
                />
                <button
                  onClick={() => handleSearch()}
                  className="bg-teal-500 text-white p-3 rounded-r-xl hover:bg-teal-600 transition-colors duration-300"
                  disabled={loading}
                >
                  بحث
                </button>
              </div>
            </div>

            <div className=" p-6 flex flex-col justify-center items-center">
              <button
                onClick={() => handleGeolocation()}
                className="w-full mt-4 py-3 rounded-xl bg-teal-500 text-white hover:bg-teal-600 transition-colors duration-300"
                disabled={loading}
              >
                تحديد موقعي الجغرافي
              </button>
            </div>
          </div>

          {/* Right Panel: Weather Display */}
          <div className="col-span-1 md:col-span-2 flex items-center justify-center">
            {renderContent()}
          </div>
        </div>
      </div>
    </main>
  );
}
