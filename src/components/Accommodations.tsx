export default function Accommodations() {
  return (
    <section id="accommodations" className="py-20 bg-bg-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Premium Accommodations
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg">
            Stay steps away from the Haram with our carefully selected hotel partners.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-stretch">
          <div className="md:w-1/2 overflow-hidden rounded-xl shadow-lg">
            <img
              src="/hotel.jpg"
              alt="Makkah hotels skyline"
              className="w-full h-80 md:h-full object-cover"
            />
          </div>

          <div className="md:w-1/2 flex flex-col justify-center">
            <div className="space-y-8">
              <div className="bg-white rounded-xl p-6 sm:p-8 shadow-md border-l-4 border-accent">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-accent font-heading text-2xl">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">5-Star Luxury</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-primary mb-2">Swissotel Makkah &amp; Similar</h3>
                <p className="text-gray-600">
                  Directly connected to the Abraj Al Bait complex. Less than a 5-minute walk to the Haram.
                  World-class amenities with panoramic views of the Holy Mosque.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 sm:p-8 shadow-md border-l-4 border-emerald-deep">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-emerald-deep font-heading text-2xl">&#9733;&#9733;&#9733;&#9733;</span>
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">4-Star Premium</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-primary mb-2">Makkah Hilton &amp; Similar</h3>
                <p className="text-gray-600">
                  Located in the heart of Makkah, just 10 minutes walking distance from Al-Masjid Al-Haram.
                  Elegant rooms, fine dining, and exceptional service for a comfortable stay.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 sm:p-8 shadow-md border-l-4 border-accent">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-accent font-heading text-2xl">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">Madinah 5-Star</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-primary mb-2">Oberoi Madinah &amp; Similar</h3>
                <p className="text-gray-600">
                  Situated just 50 meters from Al-Masjid An-Nabawi. Experience unmatched luxury and
                  spiritual serenity in the City of the Prophet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
