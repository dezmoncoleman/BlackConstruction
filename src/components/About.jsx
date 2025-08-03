const About = () => {
    return (
        <section className="bg-white text-black py-20 px-6">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">About the Team</h2>
                <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-12">
                    Black EDU is led by a passionate team of educators and architects dedicated to making architectural education accessible and engaging. Our mission is to empower students with the knowledge and skills they need to succeed in their architectural careers.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center">
            <img
              src="/avatar.png"
              alt="Team Member"
              className="w-32 h-32 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Tony Hawkins</h3>
            <p className="text-sm text-gray-500">Founder & Lead Educator</p>
          </div>
          <div className="flex flex-col items-center">
            <img
              src="/avatar.png"
              alt="Team Member"
              className="w-32 h-32 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Sara Thomas</h3>
            <p className="text-sm text-gray-500">Architect</p>
          </div>
          <div className="flex flex-col items-center">
            <img
              src="/avatar.png"
              alt="Team Member"
              className="w-32 h-32 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Victoria Moore</h3>
            <p className="text-sm text-gray-500">Content Creator</p>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;