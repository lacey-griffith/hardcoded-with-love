import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './imageCarousel.css';


// The site is served from a subfolder, so image paths need the Vite base URL.
const imagePath = `${import.meta.env.BASE_URL}images/`;

const ImageCarousel = () => {
  const images = [

    `${imagePath}image_lacey.png`,
    `${imagePath}image_LaceyRuger.png`,
    `${imagePath}image_LaceyTyler.png`,
    `${imagePath}image_lacey3.png`,
    `${imagePath}image_ruger.png`,

  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    accessibility: true,
    arrows: true,
  };

  return (
    <div className="carousel-wrapper">
      <Slider {...settings}>
        {images.map((src, index) => (
          <div key={index}>
            <img src={src} alt={`Lacey life shot ${index + 1}`} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageCarousel;
