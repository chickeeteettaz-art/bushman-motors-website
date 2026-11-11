"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faBars,
  faXmark,
  faHouse,
  faCar,
  faStore,
  faCircleInfo,
  faEnvelope,
  faTools,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

import {
  FaCar,
  FaCog,
  FaTools,
  FaTruck,
  FaShieldAlt,
  FaSearch,
  FaClipboardList,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";


const suppliers = [
  {
    name: "Midas",
    logo: "/parts-logos/midas.jpg",
    description:
      "Explore automotive parts, accessories, batteries, maintenance products and vehicle essentials.",
    url: "https://www.midas.co.za/",
    label: "Visit Midas",
  },
  {
    name: "Goldwagen",
    logo: "/parts-logos/goldwagen.jpg",
    description:
      "Find quality replacement parts and automotive components for a wide range of vehicle brands.",
    url: "https://www.goldwagen.com/",
    label: "Visit Goldwagen",
  },
  {
    name: "AutoZone",
    logo: "/parts-logos/autozone.jpg",
    description:
      "Discover vehicle spares, engine components, batteries, oils, filters and automotive accessories.",
    url: "https://autozone.co.za/",
    label: "Visit AutoZone",
  },
  {
    name: "Masterparts",
    logo: "/parts-logos/masterparts.png",
    description:
      "Source mechanical replacement parts, suspension components, steering parts and engine spares.",
    url: "https://www.masterparts.com/",
    label: "Visit Masterparts",
  },
  {
    name: "Alert Engine Parts",
    logo: "/parts-logos/alerts.jpg",
    description:
      "Find engine components, bearings, gaskets, cooling systems and other engine-related parts.",
    url: "https://www.alert.co.za/",
    label: "Visit Alert Engine Parts",
  },
  {
    name: "Grandmark",
    logo: "/parts-logos/grandmark.jpg",
    description:
      "Explore aftermarket automotive body parts, lighting, glass, mechanical components and accessories.",
    url: "https://grandmark.co.za/",
    label: "Visit Grandmark",
  },
];


const enquirySteps = [
  {
    number: "01",
    title: "Identify Your Vehicle",
    description:
      "Know your vehicle's make, model, year, engine size and transmission.",
    icon: FaCar,
  },
  {
    number: "02",
    title: "Identify the Part",
    description:
      "Provide the name of the part, part number or a photograph of the component.",
    icon: FaSearch,
  },
  {
    number: "03",
    title: "Contact a Supplier",
    description:
      "Visit one of the recommended suppliers to enquire about availability and pricing.",
    icon: FaPhoneAlt,
  },
];

export default function PartsEnquiryPage() {

    const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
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
      <section className="relative overflow-hidden border-b border-[#d6a83e]/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,168,62,0.15),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">

          <div className="max-w-3xl">

            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6a83e]/40 bg-[#d6a83e]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e9bd55]">
              <FaCog />
              Bushman Motors Parts Directory
            </span>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
              FIND THE RIGHT
              <span className="block text-[#e9bd55]">
                PARTS FOR YOUR VEHICLE.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Looking for replacement parts, mechanical spares or vehicle
              accessories? Bushman Motors connects you with established
              automotive parts suppliers across South Africa.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#suppliers"
                className="inline-flex items-center gap-3 rounded-md bg-[#d6a83e] px-7 py-3.5 text-sm font-black text-black transition hover:bg-[#f0cf78]"
              >
                EXPLORE SUPPLIERS
                <FaArrowUpRightFromSquare />
              </a>

              <Link
                href="/contact"
                className="rounded-md border border-white/20 px-7 py-3.5 text-sm font-bold text-white transition hover:border-[#d6a83e] hover:text-[#e9bd55]"
              >
                CONTACT BUSHMAN MOTORS
              </Link>

            </div>

          </div>

          {/* HERO FEATURE CARDS */}
          <div className="mt-16 grid gap-4 sm:grid-cols-3">

            {[
              {
                icon: FaTools,
                title: "Quality Parts",
                text: "Connect with established parts suppliers.",
              },
              {
                icon: FaTruck,
                title: "Multiple Suppliers",
                text: "Explore different automotive parts networks.",
              },
              {
                icon: FaShieldAlt,
                title: "Better Choices",
                text: "Compare available options before purchasing.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-xl border border-white/10 bg-[#111]/80 p-5"
                >
                  <Icon className="mb-4 text-2xl text-[#d6a83e]" />
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {item.text}
                  </p>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* SUPPLIERS SECTION */}
      
{/* PARTS SUPPLIERS */}
<section
  id="suppliers"
  className="border-y border-[#d6a83e]/20 bg-[#111111] px-6 py-24 lg:px-10"
>
  <div className="mx-auto max-w-7xl">

    {/* SECTION HEADING */}
    <div className="mb-14 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
        Automotive Parts Directory
      </p>

      <h2 className="text-4xl font-black uppercase sm:text-5xl">
        Find Your <span className="text-[#d6a83e]">Parts Supplier</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-gray-400">
        Looking for replacement parts, mechanical spares or vehicle
        accessories? Explore these established South African automotive
        suppliers and find the parts you need.
      </p>
    </div>

    {/* SUPPLIER CARDS */}
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {suppliers.map((supplier) => (
        <a
          key={supplier.name}
          href={supplier.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${supplier.name} official website`}
          className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#191919] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d6a83e] hover:shadow-[0_15px_40px_rgba(214,168,62,0.12)]"
        >

          {/* SUPPLIER LOGO */}
          <div className="flex h-36 w-full items-center justify-center rounded-lg border border-white/10 bg-white p-5 transition duration-300 group-hover:border-[#d6a83e]/60">

            <Image
              src={supplier.logo}
              alt={`${supplier.name} logo`}
              width={250}
              height={110}
              className="h-full w-full object-contain"
            />

          </div>

          {/* SUPPLIER NAME */}
          <h3 className="mt-7 text-2xl font-black transition group-hover:text-[#e9bd55]">
            {supplier.name}
          </h3>

          {/* DESCRIPTION */}
          <p className="mt-4 min-h-16 leading-7 text-gray-400">
            {supplier.description}
          </p>

          {/* REDIRECT LINK */}
          <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">

            <span className="text-sm font-bold text-[#e9bd55]">
              {supplier.label}
            </span>

            <span className="text-xl text-[#e9bd55] transition group-hover:translate-x-2">
              →
            </span>

          </div>

        </a>
      ))}

    </div>

    {/* DISCLAIMER */}
    <p className="mt-10 text-center text-xs leading-6 text-gray-500">
      Bushman Motors provides this directory as a convenience to customers.
      All supplier websites, product availability and pricing are managed
      independently by the respective businesses.
    </p>

  </div>
</section>


      {/* HOW IT WORKS */}
      <section className="border-y border-[#d6a83e]/20 bg-[#101010]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d6a83e]">
              Simple & Convenient
            </p>

            <h2 className="text-3xl font-black sm:text-4xl">
              HOW TO FIND YOUR
              <span className="text-[#e9bd55]"> PARTS</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-400">
              Follow these simple steps to make your parts enquiry easier
              and improve the chances of finding the correct component.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {enquirySteps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative">

                  <div className="mb-5 flex items-center justify-between">

                    <span className="text-4xl font-black text-[#d6a83e]/30">
                      {step.number}
                    </span>

                    <Icon className="text-2xl text-[#e9bd55]" />

                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* PARTS ENQUIRY CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">

        <div className="relative overflow-hidden rounded-2xl border border-[#d6a83e]/30 bg-gradient-to-br from-[#1d190e] to-[#090909] p-8 sm:p-12 lg:p-16">

          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d6a83e]/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">

            <div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#d6a83e]">
                Need Assistance?
              </p>

              <h2 className="text-3xl font-black leading-tight sm:text-4xl">
                NOT SURE WHICH PART
                <span className="block text-[#e9bd55]">
                  YOU NEED?
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-8 text-gray-400">
                Our team at Bushman Motors can help direct you with your
                vehicle enquiry. Contact us with your vehicle details and
                the part you are looking for.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#d6a83e] px-7 py-4 text-sm font-black text-black transition hover:bg-[#f0cf78]"
              >
                MAKE AN ENQUIRY
                <FaArrowUpRightFromSquare />
              </Link>

            </div>

            <div className="rounded-xl border border-white/10 bg-black/40 p-7">

              <div className="mb-6 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#d6a83e]/10">
                  <FaClipboardList className="text-xl text-[#e9bd55]" />
                </div>

                <h3 className="font-bold text-white">
                  Information to Prepare
                </h3>

              </div>

              <ul className="space-y-4 text-sm text-gray-400">

                {[
                  "Vehicle make and model",
                  "Vehicle year and engine size",
                  "VIN or chassis number",
                  "Name or description of the required part",
                  "Photograph of the existing component (if available)",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 text-[#d6a83e]">✓</span>
                    {item}
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER BRANDING */}
      <footer className="border-t border-[#d6a83e]/20 bg-black px-6 py-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

          <div>
            <h3 className="font-black tracking-widest text-[#e9bd55]">
              BUSHMAN MOTORS
            </h3>

            <p className="mt-1 text-xs tracking-wider text-gray-500">
              QUALITY | TRUST | PERFORMANCE
            </p>
          </div>

          <p className="text-xs text-gray-600">
            © 2026 Bushman Motors. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-xs font-bold text-gray-400 transition hover:text-[#e9bd55]"
          >
            BACK TO HOME
          </Link>

        </div>

      </footer>

    </main>
  );
}
