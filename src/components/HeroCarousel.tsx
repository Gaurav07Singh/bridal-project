import { useEffect, useState } from 'react';
import image1 from '../lib/images/pexels-deepak-sharma-503041381-35963151.jpg';
import image2 from '../lib/naeem-ad-YPHIg9uDJno-unsplash.jpg';
import image3 from '../lib/roshan-pms-2XXQkrL0k-Q-unsplash.jpg';

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: image1,
      title: 'Exquisite Bridal Moments',
      subtitle: 'DESIGNED TO MAKE EVERY MOMENT SPECIAL'
    },
    {
      image: image2,
      title: 'Timeless Elegance',
      subtitle: 'CRAFTED WITH LOVE AND PRECISION'
    },
    {
      image: image3,
      title: 'Dream Come True',
      subtitle: 'YOUR PERFECT DAY STARTS HERE'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative h-[600px] overflow-hidden">
      <div 
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {[...slides, ...slides].map((slide, index) => (
          <div key={index} className="min-w-full h-full relative">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h1 className="text-5xl md:text-6xl font-serif mb-4 tracking-wide">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl font-light tracking-widest">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Navigation dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-white w-8' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
