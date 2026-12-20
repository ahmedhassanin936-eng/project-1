import heroImage from "../assets/hero/hero-1.jpg";

function Hero() {
  return (
    <section className="flex flex-col md:flex-row border border-gray-200">
      {/* Text */}
      <div className="w-full md:w-1/2 flex items-center justify-center py-16 px-6">
        <div>
          <p className="text-gray-500 mb-3 tracking-widest text-sm">
            OUR BESTSELLERS
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold mb-5">
            Latest Arrivals
          </h1>

          <p className="text-gray-600 mb-7 max-w-md">
            Discover our latest collection of modern fashion.
          </p>

          <button className="bg-black text-white px-7 py-3 text-sm tracking-wide hover:bg-gray-800 transition">
            SHOP NOW
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="w-full md:w-1/2">
        <img
          src={heroImage}
          alt="Latest fashion collection"
          className="w-full h-[500px] object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;
