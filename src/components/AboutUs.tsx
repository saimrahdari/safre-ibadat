export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-accent mb-6">
          About Safr e Ibadat
        </h2>
        <p className="text-white/70 max-w-3xl mx-auto text-base sm:text-lg mb-16">
          With years of dedicated service, we have been guiding pilgrims on their sacred journeys
          with unmatched expertise, care, and spiritual devotion.
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mb-16">
          <div>
            <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-accent mb-2">1000+</p>
            <p className="text-white/70 text-sm sm:text-base uppercase tracking-wider">Agents Worldwide</p>
          </div>
          <div>
            <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-accent mb-2">15+</p>
            <p className="text-white/70 text-sm sm:text-base uppercase tracking-wider">Years of Service</p>
          </div>
          <div>
            <p className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold text-accent mb-2">50K+</p>
            <p className="text-white/70 text-sm sm:text-base uppercase tracking-wider">Happy Pilgrims</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8 text-left">
          <div className="bg-white/5 rounded-xl p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="text-lg font-heading font-bold text-accent mb-3">Our Mission</h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              To provide every Muslim with a seamless, dignified, and spiritually enriching journey
              to the Holy Cities. We handle every detail so you can focus on your worship.
            </p>
          </div>
          <div className="bg-white/5 rounded-xl p-6 sm:p-8 backdrop-blur-sm">
            <h3 className="text-lg font-heading font-bold text-accent mb-3">Our Vision</h3>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed">
              To be the most trusted Hajj and Umrah service provider globally, setting the standard
              for excellence in pilgrimage travel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
