"use client";
import { useState } from "react";
import CorporateLiftClub from "@/components/CorporateLiftClub";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faHouse,
  faCar,
  faStore,
  faCircleInfo,
  faEnvelope,
  faArrowRight,
  faTools
} from "@fortawesome/free-solid-svg-icons";



const vehicles = [
  {
    id: 1,
    name: "TOYOTA PRADO 4.0 V6",
    year: 2016,
    mileage: "78 000 km",
    transmission: "Automatic",
    fuel: "Petrol",
    price: "R 329,900",
    image:
      "/listing-1.png",
    tag: "Popular Choice",
  },
  {
    id: 2,
    name: "Mercedes-Benz V-Class",
    year: "2024",
    mileage: "Contact for details",
    transmission: "Automatic (to be confirmed)",
    fuel: "Diesel (to be confirmed)",
    price: "Contact for price",
    image: "/listing-2.png",
    tag: "Luxury Executive Selection",
  },
  {
    id: 3,
    name: "Ford Ranger Double Cab",
    year: "2024",
    mileage: "Contact for details",
    transmission: "Automatic (to be confirmed)",
    fuel: "Diesel (to be confirmed)",
    price: "Contact for price",
    image: "/listing-3.png",
    tag: "Premium 4x4 Selection",
  },
];

const marketplaces = [
  {
    name: "WeBuyCars",
    description:
      "Explore thousands of pre-owned vehicles and discover great deals.",
    url: "https://www.webuycars.co.za/",
    label: "Browse WeBuyCars",
    logo: "/webutcars_logo.png",
  },
  {
    name: "Cars.co.za",
    description:
      "Compare vehicle prices, specifications and reviews from dealerships.",
    url: "https://www.cars.co.za/",
    label: "Explore Cars.co.za",
    logo: "/cars_logo.png",
  },
  {
    name: "AutoTrader",
    description:
      "Find your next vehicle from one of South Africa's largest car marketplaces.",
    url: "https://www.autotrader.co.za/",
    label: "Visit AutoTrader",
    logo: "/auto_trader_logo.jpg",
  },
  {
    name: "Weelee",
    description:
      "Find your next vehicle from one of South Africa's largest car marketplaces.",
    url: "https://weelee.co.za/",
    label: "Visit Weelee",
    logo: "/weelee_logo.jpg",
  },
  {
    name: "Auto Pedegree",
    description:
      "Find your next vehicle from one of South Africa's largest car marketplaces.",
    url: "https://www.autopedigree.co.za/",
    label: "Visit Auto Pedegree",
    logo: "/auto_pedegree_logo.jpg",
  },
  {
    name: "Group 1 Automotive",
    description:
      "Find your next vehicle from one of South Africa's largest car marketplaces.",
    url: "https://www.group1cars.co.za/cars-for-sale-midrand/",
    label: "Visit Group 1 Automotive",
    logo: "/group_one.png",
  },
];

export default function Home() {

  
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#b58b32]/30 bg-[#080808]/95 backdrop-blur-md">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-10">

        {/* LOGO */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-3">
          <Image
            src="/bushman-motors-logo.png"
            alt="Bushman Motors"
            width={85}
            height={85}
            className="h-16 w-16 rounded-full object-cover"
            priority
          />

          <div>
            <h1 className="text-xl font-black tracking-wider text-[#e9bd55]">
              BUSHMAN
            </h1>
            <p className="text-xs font-bold tracking-[0.35em] text-white">
              MOTORS
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-9 text-sm font-semibold text-gray-300 md:flex">

          <Link href="/" className="transition hover:text-[#e9bd55]">
            Home
          </Link>

          <Link href="/#vehicles" className="transition hover:text-[#e9bd55]">
            Our Vehicles
          </Link>

          <Link href="/#marketplaces" className="transition hover:text-[#e9bd55]">
            Car Marketplaces
          </Link>
          <Link href="/parts" className="transition hover:text-[#e9bd55]">
            Parts Enquiry
          </Link>

          <Link href="/about" className="transition hover:text-[#e9bd55]">
            About Us
          </Link>

          <Link href="/contact" className="transition hover:text-[#e9bd55]">
            Contact
          </Link>
        </div>

        {/* DESKTOP CTA */}
        <Link
          href="/#vehicles"
          className="hidden rounded-md border border-[#d6a83e] px-5 py-2.5 text-sm font-bold text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black md:block"
        >
          Find a Car
        </Link>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-[#d6a83e]/60 text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <FontAwesomeIcon
            icon={menuOpen ? faXmark : faBars}
            className="text-xl"
          />
        </button>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full border-t border-[#d6a83e]/30 bg-[#080808] shadow-2xl md:hidden"
          >
            <div className="flex flex-col px-6 py-5">

              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-sm font-semibold text-gray-200 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon icon={faHouse} className="w-5 text-[#d6a83e]" />
                Home
              </Link>

              <Link
                href="/#vehicles"
                onClick={closeMenu}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-sm font-semibold text-gray-200 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon icon={faCar} className="w-5 text-[#d6a83e]" />
                Our Vehicles
              </Link>

              <Link
                href="/#marketplaces"
                onClick={closeMenu}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-sm font-semibold text-gray-200 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon icon={faStore} className="w-5 text-[#d6a83e]" />
                Car Marketplaces
              </Link>

              <Link
                href="/parts"
                onClick={closeMenu}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-sm font-semibold text-gray-200 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon
                  icon={faTools}
                  className="w-5 text-[#d6a83e]"
                />
                Parts Enquiry
              </Link>

              <Link
                href="/about"
                onClick={closeMenu}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-sm font-semibold text-gray-200 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon icon={faCircleInfo} className="w-5 text-[#d6a83e]" />
                About Us
              </Link>

              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex items-center gap-4 border-b border-white/10 py-4 text-sm font-semibold text-gray-200 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon icon={faEnvelope} className="w-5 text-[#d6a83e]" />
                Contact Us
              </Link>

              {/* MOBILE CTA */}
              <Link
                href="/#vehicles"
                onClick={closeMenu}
                className="mt-5 flex items-center justify-center gap-3 rounded-md bg-gradient-to-r from-[#d6a83e] to-[#f0cf78] px-5 py-3 text-sm font-black text-black transition hover:brightness-110"
              >
                Find a Car
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <p className="mt-5 text-center text-[10px] font-bold tracking-[0.25em] text-gray-500">
                QUALITY | TRUST | PERFORMANCE
              </p>

            </div>
          </div>
        )}

      </nav>
      </header>

      

{/* HERO SECTION */}
<section
  id="home"
  className="relative overflow-hidden border-b border-[#d6a83e]/30 bg-[#080706] px-6 py-16 lg:px-10 lg:py-20"
>
  {/* BACKGROUND GOLD GLOW */}
  <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6a83e]/10 blur-[120px]" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

    {/* LEFT SIDE - TEXT */}
    <div className="relative z-10">
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
        Quality | Trust | Performance
      </p>

      <h1 className="text-5xl font-black uppercase leading-tight sm:text-6xl">
        Find Your
        <span className="block bg-gradient-to-r from-[#fff0a6] via-[#d6a83e] to-[#a87517] bg-clip-text text-transparent">
          Next Vehicle.
        </span>
      </h1>

      <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
        Welcome to Bushman Motors. Discover quality vehicles,
        exceptional performance and reliable automotive solutions.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#vehicles"
          className="rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-8 py-4 font-black uppercase tracking-wide text-black transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#d6a83e]/20"
        >
          Explore Vehicles →
        </a>

        <a
          href="/about"
          className="rounded-md border border-[#d6a83e] px-8 py-4 font-bold uppercase tracking-wide text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black"
        >
          About Us
        </a>
      </div>

      {/* BRAND VALUES */}
      <div className="mt-12 flex flex-wrap gap-8 border-t border-[#d6a83e]/20 pt-7">
        <div>
          <p className="font-black uppercase tracking-wider text-[#e9bd55]">
            Quality
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Carefully Selected
          </p>
        </div>

        <div>
          <p className="font-black uppercase tracking-wider text-[#e9bd55]">
            Trust
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Customer First
          </p>
        </div>

        <div>
          <p className="font-black uppercase tracking-wider text-[#e9bd55]">
            Performance
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Every Journey
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT SIDE - DEFENDER IMAGE ONLY */}
    <div className="relative flex items-center justify-center">

      {/* GOLD BACKGROUND GLOW */}
      <div className="absolute h-80 w-80 rounded-full bg-[#d6a83e]/10 blur-[100px]" />

      {/* IMAGE CONTAINER */}
      <div className="relative z-10 w-full max-w-[530px] overflow-hidden rounded-xl border border-[#d6a83e]/30 shadow-[0_20px_60px_rgba(214,168,62,0.12)]">

        <Image
          src="/bushman-defender.png"
          alt="Land Rover Defender driving through an African off-road landscape"
          width={1060}
          height={1060}
          priority
          className="h-auto w-full object-contain"
        />

      </div>

      {/* IMAGE CAPTION */}
      <div className="absolute -bottom-5 right-5 z-20 border border-[#d6a83e]/40 bg-[#080706] px-5 py-3 shadow-xl">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">
          Built For Adventure
        </p>
        <p className="mt-1 text-sm font-black tracking-wider text-[#e9bd55]">
          BUSHMAN MOTORS
        </p>
      </div>

    </div>
  </div>

  {/* GOLD BOTTOM BORDER */}
  <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#d6a83e] to-transparent" />
</section>



      {/* FEATURED VEHICLES */}
      <section id="vehicles" className="bg-[#0b0b0b] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
                Our Collection
              </p>
              <h2 className="text-4xl font-black uppercase sm:text-5xl">
                Featured <span className="text-[#d6a83e]">Vehicles</span>
              </h2>
              <p className="mt-4 text-gray-400">
                Explore some of our handpicked vehicle selections.
              </p>
            </div>

            <span className="border-b border-[#d6a83e] pb-2 text-sm font-bold uppercase tracking-wider text-[#e9bd55]">
              Quality You Can Trust
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((car) => (
              <article
                key={car.id}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition duration-300 hover:-translate-y-2 hover:border-[#d6a83e]/70 hover:shadow-[0_15px_40px_rgba(214,168,62,0.12)]"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded bg-[#d6a83e] px-3 py-1 text-xs font-black uppercase text-black">
                    {car.tag}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-sm font-semibold text-[#d6a83e]">
                    {car.year} Model
                  </p>

                  <h3 className="mt-2 text-xl font-black">
                    {car.name}
                  </h3>

                  <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-5 text-sm text-gray-400">
                    <p>⚙ {car.transmission}</p>
                    <p>⛽ {car.fuel}</p>
                    <p>🛣 {car.mileage}</p>
                    <p>✓ Quality Selection</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase text-gray-500">
                        Asking Price
                      </p>
                      <p className="mt-1 text-2xl font-black text-[#e9bd55]">
                        {car.price}
                      </p>
                    </div>

                    <a
                      href="/contact"
                      className="rounded-md border border-[#d6a83e] px-4 py-3 text-xs font-bold uppercase text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black"
                    >
                      Enquire →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-gray-500">
            Vehicle details and prices are demonstration listings and should
            be updated with actual dealership inventory.
          </p>
        </div>
      </section>

      <CorporateLiftClub />

      {/* MARKETPLACE SECTION WITH REAL LOGOS */}
      <section
        id="marketplaces"
        className="border-y border-[#d6a83e]/20 bg-[#111111] px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
              More Vehicle Choices
            </p>

            <h2 className="text-4xl font-black uppercase sm:text-5xl">
              Explore Car <span className="text-[#d6a83e]">Marketplaces</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Looking for more options? Explore these trusted South African
              automotive platforms to compare vehicles and find your next car.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {marketplaces.map((site) => (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${site.name}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#191919] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d6a83e] hover:shadow-[0_15px_40px_rgba(214,168,62,0.12)]"
              >

                {/* MARKETPLACE LOGO */}
                <div className="flex h-36 w-full items-center justify-center rounded-lg border border-white/10 bg-white p-5 transition duration-300 group-hover:border-[#d6a83e]/60">
                  <Image
                    src={site.logo}
                    alt={`${site.name} logo`}
                    width={250}
                    height={110}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* MARKETPLACE NAME */}
                <h3 className="mt-7 text-2xl font-black transition group-hover:text-[#e9bd55]">
                  {site.name}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 min-h-16 leading-7 text-gray-400">
                  {site.description}
                </p>

                {/* REDIRECT LINK */}
                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-sm font-bold text-[#e9bd55]">
                    {site.label}
                  </span>

                  <span className="text-xl text-[#e9bd55] transition group-hover:translate-x-2">
                    →
                  </span>
                </div>

              </a>
            ))}

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-[#080808] px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
              Who We Are
            </p>

            <h2 className="text-4xl font-black uppercase leading-tight sm:text-5xl">
              Driven By
              <span className="block text-[#d6a83e]">Quality & Trust.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              At Bushman Motors, we believe that finding the right vehicle
              should be an exciting and straightforward experience. Our
              commitment is to quality, transparency and customer satisfaction.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Whether you are searching for a stylish everyday vehicle, a
              family SUV or a premium performance car, we aim to help you
              find a vehicle that suits your lifestyle and budget.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-block rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-8 py-4 font-black uppercase text-black transition hover:scale-105"
            >
              Get In Touch →
            </a>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-5 rounded-xl border border-[#d6a83e]/40" />

            <Image
              src="/bushman-motors-logo.png"
              alt="Bushman Motors emblem"
              width={600}
              height={600}
              className="relative z-10 w-full max-w-md rounded-xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="relative overflow-hidden bg-[#17130b] px-6 py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-10">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
              Your Next Journey Starts Here
            </p>
            <h2 className="text-4xl font-black uppercase sm:text-5xl">
              Ready To Find Your <span className="text-[#d6a83e]">Dream Car?</span>
            </h2>
            <p className="mt-5 text-gray-300">
              Contact Bushman Motors and let us help you find your perfect vehicle.
            </p>
          </div>

          <a
            href="/contact"
            className="rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-10 py-5 font-black uppercase tracking-wide text-black transition hover:scale-105"
          >
            Contact Bushman Motors →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#d6a83e]/30 bg-black px-6 py-12 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div className="flex items-center gap-4">
            <Image
              src="/bushman-motors-logo.png"
              alt="Bushman Motors logo"
              width={80}
              height={80}
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <h3 className="text-xl font-black tracking-wider text-[#e9bd55]">
                BUSHMAN MOTORS
              </h3>
              <p className="mt-1 text-xs tracking-[0.2em] text-gray-500">
                QUALITY | TRUST | PERFORMANCE
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-[#e9bd55]">Quick Links</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#home" className="hover:text-[#e9bd55]">Home</a>
              <a href="#vehicles" className="hover:text-[#e9bd55]">Our Vehicles</a>
              <a href="#marketplaces" className="hover:text-[#e9bd55]">Marketplaces</a>
              <a href="#about" className="hover:text-[#e9bd55]">About Us</a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-bold text-[#e9bd55]">Get In Touch</h4>
            <p className="text-sm text-gray-400">
              Email: info@bushmanmotors.co.za
            </p>
            <p className="mt-3 text-sm text-gray-400">
              South Africa
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-gray-500">
          © 2026 Bushman Motors. All Rights Reserved.
          <p className="mt-2 text-[#d6a83e]">
            QUALITY | TRUST | PERFORMANCE
          </p>
        </div>
      </footer>
    </main>
  );
}
