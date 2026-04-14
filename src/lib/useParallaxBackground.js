import { useState, useEffect } from "react";

export const useParallaxBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleDeviceOrientation = (e) => {
      // Gyro support for mobile - convert to similar offset range
      const beta = e.beta || 0; // -180 to 180
      const gamma = e.gamma || 0; // -90 to 90
      
      // Normalize to -50 to 50 range and apply same calculation
      const xPercent = ((gamma + 90) / 180) * 100;
      const yPercent = ((beta + 180) / 360) * 100;
      
      setMousePos({
        x: (xPercent - 50) * window.innerWidth / 100,
        y: (yPercent - 50) * window.innerHeight / 100
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    if (typeof window !== "undefined" && window.DeviceOrientationEvent) {
      window.addEventListener("deviceorientation", handleDeviceOrientation);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("deviceorientation", handleDeviceOrientation);
    };
  }, []);

  const xPercent = (mousePos.x / window.innerWidth) * 100;
  const yPercent = (mousePos.y / window.innerHeight) * 100;
  const offsetX = (xPercent - 50) * 0.2;
  const offsetY = (yPercent - 50) * 0.2;

  return { offsetX, offsetY };
};