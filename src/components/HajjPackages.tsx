const services = [
  {
    title: "Upgraded Mina & Arafat Tents",
    description:
      "Access to premium, fully air-conditioned tents equipped with high-quality bedding and dedicated catering services closer to the Jamarat.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    title: "Elite Scholar Guidance",
    description:
      "Reputable religious scholars accompany our groups to provide step-by-step guidance through every ritual.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: "Private Transport Logistics",
    description:
      "Dedicated, high-comfort air-conditioned coaches reserved exclusively for our pilgrims to navigate between Makkah, Madinah, Mina, and Arafat seamlessly.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75a2.25 2.25 0 004.5 0m-4.5 0a2.25 2.25 0 01-4.5 0m4.5 0h-4.5M6.75 18.75a2.25 2.25 0 01-4.5 0m4.5 0a2.25 2.25 0 00-4.5 0m4.5 0h-4.5M6.75 6.75H18m0 0l3 3m-3-3V3M6.75 6.75H3l3-3M6.75 6.75V3" />
      </svg>
    ),
  },
  {
    title: "24/7 Medical & Ground Support",
    description:
      "A dedicated on-ground management team available around the clock to handle luggage transit, catering coordination, and medical assistance.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
];

export default function HajjPackages() {
  return (
    <section id="hajj" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 overflow-hidden rounded-xl shadow-lg">
          <img
            src="/hajj.jpg"
            alt="Hajj journey"
            className="w-full h-48 sm:h-64 md:h-80 object-cover"
          />
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Our Hajj Services
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Fulfill your supreme spiritual obligation with absolute comfort. We manage the intricate
            logistics of your journey, ensuring premium accommodations and elite support at every step.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-bg-soft rounded-xl border-t-4 border-transparent hover:border-emerald-deep shadow-md hover:shadow-xl transition-all duration-300 p-6 sm:p-8"
            >
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-lg bg-white text-emerald-deep shadow-sm">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-primary mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
