function About() {
  return (
    <main>
      <section className="bg-gray-100 py-24 px-6 text-center">
        <p className="text-xs tracking-widest text-gray-500 mb-4">WHO WE ARE</p>
        <h1 className="text-4xl md:text-6xl font-semibold">About MODERN.</h1>
        <p className="max-w-2xl mx-auto text-gray-600 mt-6 leading-8">
          We create modern fashion experiences through timeless designs, quality
          materials and everyday comfort.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1000"
          alt="Fashion store"
          className="w-full h-[450px] object-cover"
        />

        <div>
          <p className="text-xs tracking-widest text-gray-500 mb-4">
            OUR STORY
          </p>
          <h2 className="text-3xl font-semibold mb-6">Fashion Made Simple.</h2>
          <p className="text-gray-600 leading-8">
            MODERN. is a fashion concept focused on bringing contemporary style
            and quality together. Our goal is to make shopping simple and
            enjoyable.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
