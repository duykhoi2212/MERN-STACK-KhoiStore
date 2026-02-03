
import React from 'react';
import Slider from 'react-slick';
import { Image } from 'antd';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import './SliderComponent.css';

const SliderComponent = ({ arrImages }) => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,          
        autoplaySpeed: 1000,     
    };

    return (
        <div>
            <Slider className="slider" {...settings}>
                {arrImages.map((image, index) => (
                    <div key={index}>
                        <Image
                            key={index}
                            src={image}
                            alt="slider"
                            
                            preview={false} 
                            loading="lazy"
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default SliderComponent;
