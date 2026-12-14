import React from "react";
import Carousel from "react-bootstrap/Carousel";
import img1 from "../images/IMG_3316.jpg";
import img2 from "../images/IMG_3538.jpg";
import img3 from "../images/IMG_3484 (1).jpg";

/* Splits text into words, then letters, so each letter can appear one by one */
const TypedText = ({ text }) => {
    let index = 0;

    return text.split(" ").map((word, w) => {
        const letters = word.split("").map((char) => (
            <span
                key={index}
                className="type-char"
                style={{ "--i": index++ }}
                aria-hidden="true"
            >
                {char}
            </span>
        ));
        index++; // small pause for the space between words

        return (
            <React.Fragment key={w}>
                <span className="type-word">{letters}</span>{" "}
            </React.Fragment>
        );
    });
};

const slides = [
    {
        img: img1,
        alt: "First slide",

        title: " to New Dimension Church",
        // title1: "Welcome ",
        typed: true,
        text: "A Place of Divine Restoration, where lives are transformed, destinies are restored, and generations are equipped through the undiluted Word of God to fulfil their divine purpose.",
    },
    {
        img: img2,
        alt: "Second slide",
        title: "One Family, United in Christ",
     
        text: "Growing together in faith, walking together in love, and building a generation grounded in God's Word.",
    },
    {
        img: img3,
        alt: "Third slide",
        title: "We Are Called to Restore",
        
        text: "Answering God's call to take His message to the nations and proclaim hope, healing, and divine restoration.",
    },
];

const Homeholder1 = () => {
    return (
        <Carousel
            fade
            controls={false}
            indicators={false}
            interval={12000}
            pause={false}
            className="carose"
        >
            {slides.map((slide) => (
                <Carousel.Item key={slide.alt}>
                    <img
                        className="d-block w-100 caroimg"
                        src={slide.img}
                        alt={slide.alt}
                    />

                    <div className="carousel-overlay"></div>

                    <Carousel.Caption className="centered-caption">
                        <h1 aria-label={slide.title}>
                            <TypedText text={slide.title} />
                        </h1>
                
                        <p>{slide.text}</p>

                        <div className="hero-actions">
                            <a
                                href="/visit"
                                className="hero-btn hero-btn-primary"
                            >
                                Plan Your Visit
                            </a>
                            <a
                                href="/about"
                                className="hero-btn hero-btn-outline"
                            >
                                Discover Our Church
                            </a>
                        </div>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default Homeholder1;
