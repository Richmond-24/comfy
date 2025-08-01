import React from "react";

export default function SplashScreen() {
  return (
    <div className="flex items-center justify-center h-screen bg-green-800">
      <div className="flex flex-col items-center gap-4">
        <img
          src="/as.jpg" 
          alt="Logo"
          className="w-24 h-24 animate-bounce"
        />
        <p className="text-white text-lg animate-pulse">Loading...</p>
      </div>
    </div>
  );
}
