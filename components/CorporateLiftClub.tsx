
import Image from "next/image";

const WHATSAPP_NUMBER = "27XXXXXXXXX"; // Replace with dealership number

const routes = [
  { destination: "Sandton", departure: "06:00 AM", origin: "Midrand" },
  { destination: "Park Town", departure: "06:20 AM", origin: "Midrand" },
  { destination: "Fourways Mall", departure: "08:00 AM", origin: "Midrand" },
  { destination: "Mall of Africa", departure: "08:00 AM", origin: "Midrand" },
];

const rentalServices = [
  {
    number: "01",
    title: "Self Drive",
    subtitle: "Freedom on your terms",
    description:
      "Enjoy the flexibility of travelling at your own pace with our self-drive vehicle rental service.",
    icon: "key",
    features: ["Flexible rental periods", "Personal travel", "Business trips"],
    message: "I am interested in self-drive vehicle rentals.",
  },
  {
    number: "02",
    title: "Cross-Border",
    subtitle: "Travel beyond boundaries",
    description:
      "Convenient vehicle rental solutions for customers travelling across South African borders.",
    icon: "globe",
    features: ["Regional travel", "Cross-border assistance", "Travel flexibility"],
    message: "I am interested in cross-border vehicle rentals.",
  },
  {
    number: "03",
    title: "With a Driver",
    subtitle: "Travel in comfort",
    description:
      "Enjoy convenient, chauffeur-driven transportation for corporate and personal journeys.",
    icon: "car",
    features: ["Professional transport", "Executive travel", "Convenient journeys"],
    message: "I am interested in chauffeur-driven vehicle rentals.",
  },
];

function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Bushman Motors,\n\n${message}\n\nPlease provide me with more information.`
  )}`;
}

function ServiceIcon({ type }: { type: string }) {
  if (type === "key") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.5" className="h-7 w-7">
        <circle cx="8" cy="15" r="5" />
        <path d="m12 12 9-9m-3 3 3 3m-6 0 3 3" />
      </svg>
    );
  }

  if (type === "globe") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.5" className="h-7 w-7">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" className="h-7 w-7">
      <path d="M3 13l2-6h14l2 6v6h-2v-2H5v2H3v-6Z" />
      <path d="M5 13h14M7 17h.01M17 17h.01M7 7l-1 6m11-6 1 6" />
    </svg>
  );
}

export default function CorporateLiftClub() {
  return (
    <section
      id="corporate-lift-club"
      className="relative overflow-hidden border-y border-[#c9a044]/20 bg-[#08090b] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-64 top-20 h-[500px] w-[500px] rounded-full bg-[#c9a044]/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute -right-64 bottom-0 h-[500px] w-[500px] rounded-full bg-[#c9a044]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION INTRODUCTION */}
        <div className="mb-16 text-center">

          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#c9a044]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.45em] text-[#d6b15c]">
              Bushman Motors Mobility
            </span>
            <span className="h-px w-12 bg-[#c9a044]" />
          </div>

          <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl lg:text-6xl">
            Corporate <span className="gold-text">Lift Club</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Professional corporate transportation and flexible vehicle
            rental solutions designed around your journey.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {["Reliable Transport", "Professional Service", "Flexible Rentals"].map(
              (item) => (
                <span
                  key={item}
                  className="border border-white/10 bg-white/[0.03] px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-gray-300"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* CORPORATE LIFT CLUB */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* VEHICLE GALLERY */}
          <div className="space-y-5">

            {/* MAIN VEHICLE */}
            <div className="group relative overflow-hidden rounded-xl border border-[#c9a044]/30 bg-[#151515]">

              <div className="relative h-[280px] sm:h-[390px]">
                <Image
                  src="/corporate-white-van.png"
                  alt="White corporate passenger transport van"
                  width={1200}
                  height={800}
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/10" />

                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#e6bd65]">
                    Corporate Lift Club
                  </span>

                  <h3 className="mt-2 text-2xl font-black uppercase sm:text-3xl">
                    Your Daily Commute,
                    <br />
                    Made Comfortable.
                  </h3>
                </div>

                <div className="absolute right-5 top-5 border border-white/20 bg-black/60 px-3 py-2 backdrop-blur-md">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white">
                    Corporate Mobility
                  </span>
                </div>
              </div>
            </div>

            {/* SECOND VEHICLE */}
            <div className="group relative overflow-hidden rounded-xl border border-[#c9a044]/30 bg-[#151515]">

              <div className="relative h-[210px] sm:h-[260px]">
                <Image
                  src="/corporate-black-van.png"
                  alt="Black premium executive passenger van"
                  width={1200}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#e6bd65]">
                    Premium Travel
                  </span>

                  <h3 className="mt-2 text-xl font-black uppercase sm:text-2xl">
                    Executive Transport
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* ROUTE INFORMATION */}
          <div>

            <div className="mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                Corporate Lift Club
              </span>

              <h3 className="mt-4 text-3xl font-black uppercase leading-tight sm:text-4xl">
                Your Route.
                <span className="block gold-text">
                  Your Schedule.
                </span>
              </h3>

              <p className="mt-5 text-sm leading-8 text-gray-400">
                Travel between Midrand and selected business and
                lifestyle destinations with our scheduled lift club
                service. Contact our team to enquire about seats and
                collection arrangements.
              </p>
            </div>

            {/* ROUTE SCHEDULE CARD */}
            <div className="overflow-hidden rounded-xl border border-[#c9a044]/30 bg-[#111214]">

              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#d6b15c]">
                    Scheduled Departures
                  </p>
                  <h4 className="mt-1 text-lg font-black uppercase">
                    Daily Routes
                  </h4>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a044]/40 text-[#e6bd65]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.5" className="h-5 w-5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {routes.map((route, index) => (
                  <div
                    key={route.destination}
                    className="group flex items-center justify-between gap-3 px-5 py-5 transition hover:bg-[#c9a044]/[0.05]"
                  >
                    <div className="flex min-w-0 items-center gap-4">

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#c9a044]/20 bg-[#c9a044]/[0.07] text-xs font-bold text-[#d6b15c]">
                        0{index + 1}
                      </span>

                      <div>
                        <p className="text-sm font-bold text-white">
                          {route.origin}
                          <span className="mx-2 text-[#c9a044]">→</span>
                          {route.destination}
                        </p>

                        <p className="mt-1 text-[10px] uppercase tracking-wider text-gray-500">
                          Scheduled departure
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-black text-[#e6bd65]">
                        {route.departure}
                      </p>

                      <a
                        href={getWhatsAppLink(
                          `I would like to enquire about the Midrand to ${route.destination} corporate lift club route departing at ${route.departure}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-[9px] font-bold uppercase tracking-wider text-gray-400 transition hover:text-[#e6bd65]"
                      >
                        Enquire →
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#c9a044]/20 bg-[#c9a044]/[0.04] px-5 py-4">
                <p className="text-[10px] leading-5 text-gray-400">
                  Departure times are scheduled times. Please contact
                  Bushman Motors to confirm availability and collection
                  arrangements.
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppLink(
                "I would like more information about the Corporate Lift Club, available routes and booking arrangements."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-md bg-gradient-to-r from-[#e9c66d] via-[#d6a83e] to-[#a87517] px-6 py-4 text-xs font-black uppercase tracking-widest text-black transition hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(214,168,62,0.2)]"
            >
              Enquire About Lift Club
              <span className="text-lg">→</span>
            </a>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-24 flex items-center gap-5">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c9a044]/50" />
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
            Vehicle Rental Services
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c9a044]/50" />
        </div>

        {/* RENTAL SERVICES */}
        <div className="mb-12 text-center">
          <h3 className="text-3xl font-black uppercase sm:text-4xl">
            Travel Your <span className="gold-text">Way.</span>
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            Choose a rental solution that suits your destination,
            travel requirements and schedule.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {rentalServices.map((service) => (
            <article
              key={service.number}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111214] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#c9a044]/70 hover:shadow-[0_20px_45px_rgba(0,0,0,0.4)] sm:p-8"
            >
              <div className="absolute right-5 top-5 text-4xl font-black text-white/[0.04]">
                {service.number}
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-[#c9a044]/30 bg-[#c9a044]/[0.08] text-[#e6bd65] transition group-hover:bg-[#c9a044]/20">
                <ServiceIcon type={service.icon} />
              </div>

              <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.3em] text-[#d6b15c]">
                {service.subtitle}
              </p>

              <h4 className="mt-2 text-2xl font-black uppercase">
                {service.title}
              </h4>

              <p className="mt-4 min-h-[72px] text-sm leading-7 text-gray-400">
                {service.description}
              </p>

              <div className="my-6 h-px bg-white/10" />

              <ul className="mb-8 space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-xs text-gray-300"
                  >
                    <span className="text-[#d6b15c]">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={getWhatsAppLink(service.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-between border border-[#c9a044]/40 px-5 py-4 text-[10px] font-black uppercase tracking-widest text-[#e6bd65] transition hover:bg-[#d6a83e] hover:text-black"
              >
                Enquire Now
                <span className="text-lg">→</span>
              </a>
            </article>
          ))}

        </div>

        

      </div>
    </section>
  );
}
