import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Carousel from 'react-bootstrap/Carousel'
import fashion from './../assets/images/fashion.jpg'
import fashion1 from './../assets/images/fashion1.jpg'
import fashion2 from './../assets/images/fashion2.jpg'
const CarouselComponent = () => {
    return (
        <Carousel>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src={fashion}
                    alt="First Slide"
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src={fashion1}
                    alt="First Slide"
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    src={fashion2}
                    alt="First Slide"
                />
            </Carousel.Item>
        </Carousel>
    )
}

export default CarouselComponent