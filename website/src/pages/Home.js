import { useState, useEffect } from "react";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";
import hero4 from "../assets/hero4.jpg";
import hero5 from "../assets/hero5.jpg";

const images = [hero1, hero2, hero3, hero4, hero5];

const Home = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [currentImage, setCurrentImage] = useState(0);

  // Handle mouse movement
  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20; // movement intensity
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setOffset({ x, y });
  };

  // Change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="h-screen relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Current Background Image */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center transition-transform duration-500"
        style={{
          backgroundImage: `url(${images[currentImage]})`,
          transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      ></div>

      {/* Center Content */}
      
    </div>
  );
};

export default Home;