import React from 'react';
import Header from '../components/Header.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About';
import Products from '../components/Products.jsx';

const Home = () => {
    return (
        <>
            <Header />
            <Hero />
            <About />
            <Products />
        </>
    )
};

export default Home;