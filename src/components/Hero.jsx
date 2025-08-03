const Hero = () => {
  return (
    <section className="bg-black text-white py-20 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Learn Architecture with Clarity & Confidence
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-300">
          Black EDU creates educational videos to help college students understand the fundamentals of architecture.
        </p>
        <button className="bg-white text-black font-semibold py-3 px-6 rounded-full hover:bg-gray-200 transition">
          Explore Our Courses
        </button>
      </div>
    </section>
  );
};

export default Hero;
