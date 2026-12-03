
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faCar,
  faSearch,
  faGaugeHigh,
  faGasPump,
  faGear,
  faArrowRight,
  faPhone,
  faFilter,
  faCalendar,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import { faXmark } from "@fortawesome/free-solid-svg-icons/faXmark";
import { faBars } from "@fortawesome/free-solid-svg-icons/faBars";
import { faHouse } from "@fortawesome/free-solid-svg-icons/faHouse";
import { faStore } from "@fortawesome/free-solid-svg-icons/faStore";
import { faTools } from "@fortawesome/free-solid-svg-icons/faTools";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons/faCircleInfo";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons/faEnvelope";

interface Vehicle {
  id: number;
  name: string;
  year: string | number;
  category: string;
  mileage: string;
  transmission: string;
  fuel: string;
  price: string;
  image: string;
  tag: string;
  description: string;
  monthlyPayment?: string;
  finance?: {
    term: string;
    interest: string;
    gfv: string;
    deposit?: string;
  };
  promotionStatus?: string;
}

const vehicles: Vehicle[] = [
  // EXISTING VEHICLES
  {
    id: 1,
    name: "Toyota Prado 4.0 V6",
    year: 2016,
    category: "SUV",
    mileage: "78 000 km",
    transmission: "Automatic",
    fuel: "Petrol",
    price: "R 329,900",
    image: "/vehicles/listing-1.png",
    tag: "Popular Choice",
    description:
      "A premium SUV offering comfort, reliability and excellent performance.",
  },
  {
    id: 2,
    name: "Mercedes-Benz V-Class",
    year: 2024,
    category: "Luxury",
    mileage: "Contact for details",
    transmission: "Automatic (to be confirmed)",
    fuel: "Diesel (to be confirmed)",
    price: "Contact for price",
    image: "/vehicles/listing-2.png",
    tag: "Luxury Selection",
    description:
      "A luxury executive vehicle designed for comfort and sophisticated travel.",
  },
  {
    id: 3,
    name: "Ford Ranger Double Cab",
    year: 2024,
    category: "Bakkie",
    mileage: "Contact for details",
    transmission: "Automatic (to be confirmed)",
    fuel: "Diesel (to be confirmed)",
    price: "Contact for price",
    image: "/vehicles/listing-3.png",
    tag: "Premium Selection",
    description:
      "A versatile double cab combining everyday practicality with impressive capability.",
  },

  // NEW FORD VEHICLES
  {
    id: 4,
    name: "Ford Everest Active",
    year: 2026,
    category: "SUV",
    mileage: "New",
    transmission: "10-Speed Automatic",
    fuel: "Diesel",
    price: "Enquire for current price",
    monthlyPayment: "R9,699",
    image: "/vehicles/ford-everest-active.jpeg",
    tag: "Ford Everest",
    description:
      "Ford Everest Active 2.0L SiT Active 4x2 10AT. A spacious and capable SUV designed for comfort and adventure.",
    finance: {
      term: "48 Months",
      interest: "6.45%",
      gfv: "54.8%",
    },
    promotionStatus: "November promotion expired",
  },
  {
    id: 5,
    name: "Ford Ranger XLT",
    year: 2026,
    category: "Bakkie",
    mileage: "New",
    transmission: "10-Speed Automatic",
    fuel: "Diesel",
    price: "Enquire for current price",
    monthlyPayment: "R7,399",
    image: "/vehicles/ford-ranger-xlt.jpeg",
    tag: "Ford Ranger",
    description:
      "Ford Ranger XLT 2.0L SiT Double Cab XLT 4x2 10AT. A practical and powerful double cab for work and everyday driving.",
    finance: {
      term: "48 Months",
      interest: "4.75%",
      gfv: "55.9%",
    },
    promotionStatus: "November promotion expired",
  },
  {
    id: 6,
    name: "Ford Ranger XL SuperCab",
    year: 2026,
    category: "Bakkie",
    mileage: "New",
    transmission: "Manual (as advertised configuration)",
    fuel: "Diesel",
    price: "Enquire for current price",
    monthlyPayment: "R7,699",
    image: "/vehicles/ford-ranger-xl-supercab.jpeg",
    tag: "Ford Ranger",
    description:
      "Ford Ranger XL 2.0L SiT SuperCab XL 4x2. A dependable workhorse built for business and everyday functionality.",
    finance: {
      term: "48 Months",
      interest: "8.05%",
      gfv: "55.1%",
    },
    promotionStatus: "November promotion expired",
  },
  {
    id: 7,
    name: "Ford Ranger Wildtrak",
    year: 2026,
    category: "Bakkie",
    mileage: "New",
    transmission: "10-Speed Automatic",
    fuel: "Diesel",
    price: "Enquire for current price",
    monthlyPayment: "R15,299",
    image: "/vehicles/ford-ranger-wildtrak.jpeg",
    tag: "Premium Selection",
    description:
      "Ford Ranger Wildtrak Double Cab 4x2 2.3L Turbocharged 10AT. A premium double cab with a bold design and impressive capability.",
    finance: {
      term: "48 Months",
      interest: "10.8%",
      gfv: "56.4%",
      deposit: "No Deposit",
    },
    promotionStatus: "October promotion expired",
  },
];

const categories = [
  "All Vehicles",
  "SUV",
  "Bakkie",
  "Luxury",
];

export default function VehiclesPage() {

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Vehicles");

    const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  
  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        vehicle.category
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Vehicles" ||
        vehicle.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <main className="min-h-screen bg-[#080808] text-white">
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

          <Link href="/vehicles" className="transition hover:text-[#e9bd55]">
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
      <section className="relative overflow-hidden border-b border-[#d6a83e]/30 bg-[#100e09] px-6 py-20 lg:px-10">

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6a83e]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl text-center">

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.4em] text-[#d6a83e]">
            Bushman Motors
          </p>

          <h1 className="text-4xl font-black uppercase sm:text-6xl">
            Explore Our
            <span className="block text-[#e9bd55]">
              Vehicles
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Discover our collection of quality vehicles.
            From luxury SUVs to powerful bakkies, find a
            vehicle that matches your lifestyle, needs and
            budget.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <a
              href="#vehicle-list"
              className="rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-8 py-4 font-black uppercase tracking-wide text-black transition hover:-translate-y-1"
            >
              Browse Vehicles
            </a>

            <Link
              href="/contact"
              className="rounded-md border border-[#d6a83e] px-8 py-4 font-bold uppercase text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black"
            >
              Contact Us
            </Link>

          </div>

          {/* VEHICLE STATISTICS */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-[#d6a83e]/20 pt-8 sm:grid-cols-3">

            <div>
              <p className="text-3xl font-black text-[#e9bd55]">
                {vehicles.length}
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-500">
                Available Listings
              </p>
            </div>

            <div>
              <p className="text-3xl font-black text-[#e9bd55]">
                3
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-500">
                Vehicle Categories
              </p>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-3xl font-black text-[#e9bd55]">
                Quality
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-gray-500">
                You Can Trust
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* VEHICLE LISTINGS */}
      <section
        id="vehicle-list"
        className="bg-[#0b0b0b] px-6 py-20 lg:px-10"
      >

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-12">

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
              Find Your Next Vehicle
            </p>

            <h2 className="text-3xl font-black uppercase sm:text-4xl">
              Our Vehicle
              <span className="text-[#d6a83e]">
                {" "}Collection
              </span>
            </h2>

            <p className="mt-4 text-gray-400">
              Browse our available vehicle selections and
              enquire about your preferred model.
            </p>

          </div>

          {/* SEARCH AND FILTER */}
          <div className="mb-12 flex flex-col gap-5 rounded-xl border border-white/10 bg-[#151515] p-5 md:flex-row md:items-center md:justify-between">

            {/* SEARCH */}
            <div className="relative w-full md:max-w-md">

              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d6a83e]"
              />

              <input
                type="text"
                placeholder="Search vehicle name..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                className="w-full rounded-md border border-white/10 bg-[#080808] py-4 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#d6a83e]"
              />

            </div>

            {/* CATEGORY FILTER */}
            <div className="flex flex-wrap items-center gap-3">

              <FontAwesomeIcon
                icon={faFilter}
                className="text-[#d6a83e]"
              />

              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-4 py-3 text-xs font-bold uppercase tracking-wide transition ${
                    selectedCategory === category
                      ? "bg-[#d6a83e] text-black"
                      : "border border-white/10 text-gray-400 hover:border-[#d6a83e] hover:text-[#e9bd55]"
                  }`}
                >
                  {category}
                </button>
              ))}

            </div>

          </div>

          {/* RESULTS COUNT */}
          <div className="mb-7 flex items-center justify-between">

            <p className="text-sm text-gray-400">
              Showing{" "}
              <span className="font-bold text-[#e9bd55]">
                {filteredVehicles.length}
              </span>{" "}
              vehicle(s)
            </p>

            <p className="text-xs uppercase tracking-wider text-gray-600">
              Quality | Trust | Performance
            </p>

          </div>

          {/* VEHICLE CARDS */}
          {filteredVehicles.length > 0 ? (

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

              {filteredVehicles.map((vehicle) => (

                <article
                  key={vehicle.id}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition duration-300 hover:-translate-y-2 hover:border-[#d6a83e]/70 hover:shadow-[0_15px_40px_rgba(214,168,62,0.12)]"
                >

                  {/* IMAGE */}
                  <div className="relative h-64 overflow-hidden bg-[#202020]">

                    <Image
                      src={vehicle.image}
                      alt={vehicle.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-4 top-4 rounded bg-[#d6a83e] px-3 py-2 text-xs font-black uppercase text-black">
                      {vehicle.tag}
                    </span>

                    <span className="absolute bottom-4 right-4 rounded bg-black/80 px-3 py-2 text-xs font-bold uppercase text-white backdrop-blur-sm">
                      {vehicle.category}
                    </span>

                  </div>

                  {/* VEHICLE DETAILS */}
                  <div className="p-6">

                    <p className="text-sm font-semibold text-[#d6a83e]">
                      {vehicle.year} Model
                    </p>

                    <h3 className="mt-2 min-h-14 text-xl font-black uppercase">
                      {vehicle.name}
                    </h3>

                    <p className="mt-3 min-h-14 text-sm leading-6 text-gray-400">
                      {vehicle.description}
                    </p>

                    {/* SPECIFICATIONS */}
                    <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-5 text-xs text-gray-400">

                      <p className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faGear}
                          className="text-[#d6a83e]"
                        />
                        {vehicle.transmission}
                      </p>

                      <p className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faGasPump}
                          className="text-[#d6a83e]"
                        />
                        {vehicle.fuel}
                      </p>

                      <p className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faGaugeHigh}
                          className="text-[#d6a83e]"
                        />
                        {vehicle.mileage}
                      </p>

                      <p className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faCalendar}
                          className="text-[#d6a83e]"
                        />
                        {vehicle.year}
                      </p>

                    </div>

                    {/* FINANCE INFORMATION */}
                    {vehicle.finance && (

                      <div className="mt-5 rounded-lg border border-[#d6a83e]/20 bg-[#0b0b0b] p-4">

                        <div className="mb-3 flex items-center justify-between">

                          <p className="text-xs font-bold uppercase tracking-wider text-[#e9bd55]">
                            Advertised Finance
                          </p>

                          <FontAwesomeIcon
                            icon={faTag}
                            className="text-[#d6a83e]"
                          />

                        </div>

                        <p className="text-2xl font-black text-white">
                          {vehicle.monthlyPayment}
                          <span className="ml-1 text-xs font-normal text-gray-500">
                            PM
                          </span>
                        </p>

                        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">

                          <div>
                            <p className="text-xs font-bold text-white">
                              {vehicle.finance.term}
                            </p>
                            <p className="mt-1 text-[9px] uppercase text-gray-500">
                              Term
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold text-white">
                              {vehicle.finance.interest}
                            </p>
                            <p className="mt-1 text-[9px] uppercase text-gray-500">
                              Interest
                            </p>
                          </div>

                          <div>
                            <p className="text-xs font-bold text-white">
                              {vehicle.finance.gfv}
                            </p>
                            <p className="mt-1 text-[9px] uppercase text-gray-500">
                              GFV
                            </p>
                          </div>

                        </div>

                        {vehicle.finance.deposit && (
                          <p className="mt-3 text-xs font-bold text-[#e9bd55]">
                            Deposit: {vehicle.finance.deposit}
                          </p>
                        )}

                        <p className="mt-3 text-[10px] text-gray-500">
                          {vehicle.promotionStatus}. Contact us for current finance offers and availability.
                        </p>

                      </div>

                    )}

                    {/* PRICE AND ENQUIRY */}
                    <div className="mt-6">

                      <p className="text-xs uppercase text-gray-500">
                        {vehicle.monthlyPayment
                          ? "Current Vehicle Pricing"
                          : "Asking Price"}
                      </p>

                      <p className="mt-1 text-xl font-black text-[#e9bd55]">
                        {vehicle.price}
                      </p>

                      <Link
                        href={`/contact?vehicle=${encodeURIComponent(vehicle.name)}`}
                        className="mt-5 flex w-full items-center justify-center gap-3 rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-5 py-4 text-sm font-black uppercase tracking-wide text-black transition hover:brightness-110"
                      >
                        Enquire Now

                        <FontAwesomeIcon
                          icon={faArrowRight}
                        />
                      </Link>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* NO RESULTS */
            <div className="rounded-xl border border-white/10 bg-[#151515] px-6 py-20 text-center">

              <FontAwesomeIcon
                icon={faCar}
                className="mb-5 text-5xl text-[#d6a83e]"
              />

              <h3 className="text-2xl font-black uppercase">
                No Vehicles Found
              </h3>

              <p className="mt-3 text-gray-400">
                We could not find any vehicles matching your search.
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Vehicles");
                }}
                className="mt-7 rounded-md bg-[#d6a83e] px-7 py-3 text-sm font-bold uppercase text-black transition hover:bg-[#e9bd55]"
              >
                Clear Filters
              </button>

            </div>

          )}

        </div>

      </section>

      {/* CONTACT CTA */}
      <section className="border-y border-[#d6a83e]/20 bg-[#17130b] px-6 py-20 lg:px-10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

          <div>

            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
              Need Assistance?
            </p>

            <h2 className="text-3xl font-black uppercase sm:text-4xl">
              Find Your Perfect
              <span className="text-[#d6a83e]">
                {" "}Vehicle.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-gray-400">
              Get in touch with Bushman Motors. Our team
              is ready to assist you with vehicle enquiries
              and help you find the right deal.
            </p>

          </div>

          <Link
            href="/contact"
            className="flex shrink-0 items-center gap-3 rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-9 py-5 font-black uppercase text-black transition hover:scale-105"
          >
            <FontAwesomeIcon icon={faPhone} />
            Contact Us
          </Link>

        </div>

      </section>

    </main>
  );
}
