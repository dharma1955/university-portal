import { useState } from "react";
import "./Hero.css";

function Hero() {
  const images = [
    "/college1.png",
    "/college2.png",
    "/college3.png"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className="hero">
      <div
        className="hero-image"
        style={{ backgroundImage: `url(${images[currentIndex]})` }}
      >
        <button className="prev-btn" onClick={goToPrevious}>
          ❮
        </button>

        <button className="next-btn" onClick={goToNext}>
          ❯
        </button>
      </div>
    </div>
  );
}

export default Hero;