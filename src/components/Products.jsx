const Products = () => {
    const videos = [
        {
            id: 1,
      title: "Intro to Architecture: Foundations",
      description: "Understand the core principles of architectural design in this beginner-friendly video.",
      thumbnail: "/introtoarchitecture.png",
    },
    {
      id: 2,
      title: "Structural Systems Simplified",
      description: "Learn how buildings stand up with clear explanations of structural systems.",
      thumbnail: "/StructuralDiagrams.webp",
    },
    {
      id: 3,
      title: "Mastering Floor Plans",
      description: "Decode architectural drawings and floor plans with ease.",
      thumbnail: "/floorplans.webp",
    },
  ];

  return (
    <section className="bg-gray-100 text-black py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Educational Videos</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {videos.map((video) => (
            <div key={video.id} className="bg-white shadow-md rounded-2xl overflow-hidden">
              <img src={video.thumbnail} alt={video.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{video.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{video.description}</p>
                <button className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;