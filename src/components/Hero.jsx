import React from "react";

const Hero = () => {
    return (
        <section className="bg-black text-white h-screen flex flex-col justify-center items-center px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
                Learn Architecture with Confidence
            </h1>
            <p className="text-lg md:text-2xl mb-6 max-w-2xl">
                Master architecture through our expert-crafted educational videos. Built for students like you.
            </p>
            <a 
            href="tell:+1234567890" 
            className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
            >
                Call Us to Learn More
            </a>
        </section>
    );
};

export default Hero;