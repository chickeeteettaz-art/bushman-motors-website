"use client"
import { useState } from "react";
import Image from "next/image";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHandshake,
  faAward,
  faUsers,
  faShieldHalved,
  faChartLine,
  faGlobe,
  faBullseye,
  faEye,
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


// ============================================
// COMPANY VALUES
// ============================================

const values = [
  {
    number: "01",
    title: "Honesty & Transparency",
    description:
      "We believe in conducting business with honesty, openness and integrity in every interaction.",
    icon: faHandshake,
  },
  {
    number: "02",
    title: "Hard Work & Determination",
    description:
      "Our journey is built on dedication, sacrifice and the determination to keep moving forward.",
    icon: faAward,
  },
  {
    number: "03",
    title: "Customer Satisfaction",
    description:
      "We are committed to understanding our clients and helping them find the right vehicles.",
    icon: faUsers,
  },
  {
    number: "04",
    title: "Trust & Reliability",
    description:
      "Strong relationships and dependable service remain at the centre of our business.",
    icon: faShieldHalved,
  },
  {
    number: "05",
    title: "Growth Through Relationships",
    description:
      "We value the partnerships and connections that allow our business to grow across Africa.",
    icon: faChartLine,
  },
];

// ============================================
// COMPANY HISTORY
// ============================================

const milestones = [
  {
    year: "2008",
    title: "The Beginning",
    description:
      "Bushman Motors was founded in 2008 by Joseph Batista Kavindi, with a simple vision: to build a trusted name in the motor industry through hard work, determination, and commitment.",
  },
  {
    year: "Early Years",
    title: "Building Through Experience",
    description:
      "Our journey began with buying and selling vehicles as independent middlemen, connecting car buyers with sellers and helping clients find the right vehicles at the right prices.",
  },
  {
    year: "Growing Connections",
    title: "Cross-Border Opportunities",
    description:
      "In the early days, we built our business through dedication and sacrifice. We also saved money earned from driver packages and transport arrangements, particularly from drivers transporting vehicles across borders into Zambia, Botswana, and Tanzania.",
  },
  {
    year: "Today",
    title: "A Growing African Business",
    description:
      "Today, Bushman Motors continues to grow with a focus on vehicle sales, sourcing, imports and exports, and connecting customers across Southern and East Africa.",
  },
];

// ============================================
// FOUNDER IMAGE PLACEHOLDER
// ============================================

function FounderPlaceholder() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="relative flex min-h-[440px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#c9a044]/40 bg-gradient-to-br from-[#292114] via-[#17130c] to-[#080706]">

      <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-[#d6a83e]/10 blur-[90px]" />

      <svg
        viewBox="0 0 240 280"
        fill="none"
        className="relative z-10 h-64 w-56 text-[#c9a044]/50"
        aria-hidden="true"
      >
        <circle
          cx="120"
          cy="76"
          r="49"
          fill="currentColor"
          opacity="0.45"
        />

        <path
          d="M35 260c3-69 34-111 85-111s82 42 85 111H35Z"
          fill="currentColor"
          opacity="0.45"
        />

        <path
          d="M80 143l40 43 40-43"
          stroke="#e9bd55"
          strokeWidth="3"
          opacity="0.6"
        />
      </svg>

      <div className="relative z-10 mt-2 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
          Founder Portrait
        </p>

        <p className="mt-2 text-sm font-bold text-white">
          Joseph Batista Kavindi
        </p>

        <p className="mt-2 text-[10px] text-gray-500">
          Replace with founder photograph
        </p>
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#d6a83e] to-transparent" />
    </div>
  );
}

// ============================================
// ABOUT US PAGE
// ============================================

export default function AboutPage() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  return (
    <main className="min-h-screen overflow-hidden bg-[#080706] text-white">

      {/* =====================================
          TOP NAVIGATION
      ====================================== */}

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


      {/* =====================================
          HERO / ABOUT US INTRODUCTION
      ====================================== */}

      <section className="relative overflow-hidden border-b border-[#c9a044]/20 bg-[#0d0b08] px-6 py-20 lg:px-12 lg:py-28">

        <div className="absolute -right-32 -top-20 h-[450px] w-[450px] rounded-full bg-[#c9a044]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* BREADCRUMB */}
          <div className="mb-12 border-b border-[#c9a044]/20 pb-8">

            <div className="flex items-center gap-3 text-xs">

              <Link
                href="/"
                className="font-semibold text-gray-500 transition hover:text-[#e9bd55]"
              >
                Home
              </Link>

              <span className="text-[#d6a83e]">/</span>

              <span className="font-bold uppercase tracking-widest text-[#e9bd55]">
                About Us
              </span>

            </div>

            {/* CLEAR PAGE TITLE */}
            <div className="mt-8 flex items-center gap-4">

              <div className="h-14 w-1 bg-gradient-to-b from-[#f5d77f] to-[#a87517]" />

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                  Get To Know Us
                </p>

                <h1 className="mt-2 text-3xl font-black uppercase tracking-wider text-white sm:text-4xl">
                  ABOUT <span className="gold-text">US</span>
                </h1>
              </div>

            </div>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400">
              Discover the people, history and vision behind Bushman Motors.
              Learn about our journey since 2008 and the values that continue
              to drive our business across Africa.
            </p>

          </div>

          {/* HERO CONTENT */}
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-12 bg-[#d6a83e]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.45em] text-[#d6b15c]">
                  The Bushman Motors Story
                </span>
              </div>

              <h2 className="text-5xl font-black uppercase leading-[1.1] sm:text-6xl lg:text-7xl">
                Built On
                <span className="block gold-text">
                  Hard Work.
                </span>
                Driven By
                <span className="block gold-text">
                  Trust.
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
                From humble beginnings in 2008 to a growing African
                motor business, our journey is one of determination,
                opportunity and strong relationships.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <a
                  href="#our-story"
                  className="rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-7 py-4 text-xs font-black uppercase tracking-wider text-black transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#d6a83e]/20"
                >
                  Discover Our Story →
                </a>

                <Link
                  href="/contact"
                  className="rounded-md border border-[#d6a83e] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black"
                >
                  Contact Us
                </Link>

              </div>

            </div>

            {/* COMPANY LOGO */}
            <div className="relative mx-auto w-full max-w-[550px]">

              <div className="absolute inset-0 rounded-full bg-[#c9a044]/10 blur-[100px]" />

              <Image
                src="/bushman-motors-logo.png"
                alt="Bushman Motors company emblem"
                width={650}
                height={650}
                priority
                className="relative z-10 w-full object-contain drop-shadow-[0_20px_50px_rgba(214,168,62,0.15)]"
              />

              <div className="relative z-10 mt-2 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                  Established 2008
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================
          FOUNDER STORY
      ====================================== */}

      <section
        id="our-story"
        className="relative scroll-mt-32 px-6 py-24 lg:px-12 lg:py-32"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1.15fr]">

          {/* FOUNDER PORTRAIT */}
          <div className="relative">

            <div className="absolute -left-4 -top-4 h-28 w-28 border-l-2 border-t-2 border-[#c9a044]" />

            <div className="relative min-h-[420px] overflow-hidden rounded-xl border border-[#c9a044]/40">
              <Image
                src="/joseph-batista-kavindi.png"
                alt="Joseph Batista Kavindi, founder of Bushman Motors"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 z-10">
                <p className="text-xs font-bold uppercase tracking-widest text-[#e9bd55]">
                  Founder & Visionary
                </p>
                <h3 className="mt-2 text-2xl font-black uppercase">
                  Joseph Batista Kavindi
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-4 z-20 border border-[#c9a044]/50 bg-[#17130c] px-6 py-5 shadow-xl sm:-right-6">

              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#d6b15c]">
                Founder & Visionary
              </p>

              <h3 className="mt-2 text-lg font-black uppercase">
                Joseph Batista
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                Kavindi
              </p>

            </div>

          </div>

          {/* FOUNDER STORY TEXT */}
          <div className="pt-8 lg:pt-0">

            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
              Our Journey Since 2008
            </p>

            <h2 className="mt-5 text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">
              A Vision Built Through
              <span className="block gold-text">
                Determination.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-sm leading-8 text-gray-400">

              <p>
                Bushman Motors was founded in 2008 by Joseph Batista
                Kavindi, with a simple vision: to build a trusted name
                in the motor industry through hard work, determination,
                and commitment.
              </p>

              <p>
                Our journey began with buying and selling vehicles as
                independent middlemen, connecting car buyers with
                sellers and helping clients find the right vehicles
                at the right prices.
              </p>

              <p>
                In the early days, we built our business through
                dedication and sacrifice. We also saved money earned
                from driver packages and transport arrangements,
                particularly from drivers transporting vehicles across
                borders into Zambia, Botswana, and Tanzania.
              </p>

              <p>
                These cross-border journeys gave us valuable experience
                in the motor trade, international vehicle markets,
                logistics, and customer relationships.
              </p>

              <p>
                What started as a small hustle gradually developed
                into a bigger business vision.
              </p>

              <p>
                Today, Bushman Motors continues to grow with a focus
                on vehicle sales, sourcing, imports and exports, and
                connecting customers across Southern and East Africa.
              </p>

            </div>

            <div className="mt-9 border-l-2 border-[#d6a83e] pl-6">

              <p className="text-lg font-bold italic leading-8 text-[#e9bd55]">
                "From humble beginnings in 2008 to a growing African
                motor business, our journey continues."
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          COMPANY HISTORY TIMELINE
      ====================================== */}

      <section className="border-y border-[#c9a044]/20 bg-[#100d08] px-6 py-24 lg:px-12 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
              Our History
            </p>

            <h2 className="mt-5 text-3xl font-black uppercase sm:text-5xl">
              The Road <span className="gold-text">So Far.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
              Every milestone represents dedication, experience
              and the relationships that have shaped Bushman Motors.
            </p>

          </div>

          <div className="relative mx-auto max-w-4xl">

            <div className="absolute bottom-8 left-[18px] top-8 w-px bg-gradient-to-b from-[#e9bd55] via-[#a87517] to-transparent sm:left-[31px]" />

            <div className="space-y-12">

              {milestones.map((item, index) => (

                <div
                  key={item.year}
                  className="relative grid grid-cols-[38px_1fr] gap-5 sm:grid-cols-[65px_1fr] sm:gap-8"
                >

                  <div className="relative z-10 flex justify-center">
                    <div className="mt-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#d6a83e] bg-[#17130c] text-xs font-black text-[#e9bd55] sm:h-14 sm:w-14">
                      0{index + 1}
                    </div>
                  </div>

                  <div className="border border-white/10 bg-[#17130c] p-6 transition hover:border-[#c9a044]/50 sm:p-8">

                    <p className="text-xs font-black uppercase tracking-[0.3em] text-[#d6b15c]">
                      {item.year}
                    </p>

                    <h3 className="mt-3 text-xl font-black uppercase sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-gray-400">
                      {item.description}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          AFRICAN CONNECTIONS
      ====================================== */}

      <section className="relative overflow-hidden px-6 py-24 lg:px-12 lg:py-28">

        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#c9a044]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                Beyond Borders
              </p>

              <h2 className="mt-5 text-3xl font-black uppercase leading-tight sm:text-5xl">
                Growing Through
                <span className="block gold-text">
                  African Connections.
                </span>
              </h2>

              <p className="mt-7 text-sm leading-8 text-gray-400">
                These cross-border journeys gave us valuable experience
                in the motor trade, international vehicle markets,
                logistics, and customer relationships.
              </p>

              <p className="mt-5 text-sm leading-8 text-gray-400">
                Our experience connecting people and vehicles across
                borders helped shape our wider business vision.
                Today, we continue to focus on connecting customers
                across Southern and East Africa.
              </p>

              <div className="mt-9 grid grid-cols-3 gap-3">

                {["Zambia", "Botswana", "Tanzania"].map((country) => (

                  <div
                    key={country}
                    className="border border-[#c9a044]/30 bg-[#17130c] px-3 py-5 text-center"
                  >
                    <span className="text-xs font-black uppercase tracking-wider text-[#e9bd55]">
                      {country}
                    </span>
                  </div>

                ))}

              </div>

            </div>

            {/* AFRICAN CONNECTIONS IMAGE PLACEHOLDER */}
            
{/* AFRICAN CONNECTIONS IMAGE */}
<div className="group relative overflow-hidden rounded-xl border border-[#c9a044]/30 bg-[#17130c]">

  <div className="relative min-h-[350px] sm:min-h-[460px]">

    <Image
      src="/bushman-defender.png"
      alt="Bushman Motors Land Rover Defender representing African cross-border vehicle trade"
      fill
      sizes="(max-width: 1024px) 100vw, 50vw"
      className="object-cover object-center transition duration-700 group-hover:scale-105"
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

    {/* Image caption */}
    <div className="absolute bottom-0 left-0 z-10 p-6 sm:p-8">

      <div className="mb-4 flex items-center gap-3">
        <FontAwesomeIcon
          icon={faGlobe}
          className="h-5 w-5 text-[#e9bd55]"
        />

        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#e9bd55]">
          Beyond Borders
        </span>
      </div>

      <h3 className="text-2xl font-black uppercase text-white sm:text-3xl">
        African Motor Trade
      </h3>

      <p className="mt-3 max-w-md text-sm leading-7 text-gray-300">
        Connecting people, vehicles and opportunities across
        Southern and East Africa.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {["Zambia", "Botswana", "Tanzania"].map((country) => (
          <span
            key={country}
            className="rounded-full border border-[#d6a83e]/50 bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#e9bd55]"
          >
            {country}
          </span>
        ))}
      </div>

    </div>

    {/* Gold bottom accent */}
    <div className="absolute bottom-0 left-0 z-20 h-1 w-full bg-gradient-to-r from-transparent via-[#d6a83e] to-transparent" />

  </div>
</div>


          </div>

        </div>
      </section>


      {/* =====================================
          VISION AND MISSION
      ====================================== */}

      <section className="border-y border-[#c9a044]/20 bg-[#100d08] px-6 py-24 lg:px-12 lg:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
              What Guides Us
            </p>

            <h2 className="mt-5 text-3xl font-black uppercase sm:text-5xl">
              Our Purpose. <span className="gold-text">Our Direction.</span>
            </h2>

          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {/* VISION */}
            <div className="relative overflow-hidden border border-[#c9a044]/40 bg-gradient-to-br from-[#211a0e] to-[#100d08] p-8 sm:p-12">

              <span className="absolute right-6 top-2 text-8xl font-black text-white/[0.04]">
                V
              </span>

              <div className="relative">

                <FontAwesomeIcon
                  icon={faEye}
                  className="h-9 w-9 text-[#e9bd55]"
                />

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                  01 / Our Vision
                </p>

                <h3 className="mt-5 text-3xl font-black uppercase">
                  Where We Want To Go.
                </h3>

                <p className="mt-6 text-base leading-8 text-gray-300">
                  To become a trusted and recognised motor vehicle
                  trading company across Africa.
                </p>

                <div className="mt-10 h-px w-full bg-gradient-to-r from-[#d6a83e] to-transparent" />

              </div>

            </div>

            {/* MISSION */}
            <div className="relative overflow-hidden border border-[#c9a044]/40 bg-gradient-to-br from-[#211a0e] to-[#100d08] p-8 sm:p-12">

              <span className="absolute right-6 top-2 text-8xl font-black text-white/[0.04]">
                M
              </span>

              <div className="relative">

                <FontAwesomeIcon
                  icon={faBullseye}
                  className="h-9 w-9 text-[#e9bd55]"
                />

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                  02 / Our Mission
                </p>

                <h3 className="mt-5 text-3xl font-black uppercase">
                  What Drives Us.
                </h3>

                <p className="mt-6 text-base leading-8 text-gray-300">
                  To provide reliable vehicles, professional service,
                  competitive prices, and lasting relationships with
                  our clients.
                </p>

                <div className="mt-10 h-px w-full bg-gradient-to-r from-[#d6a83e] to-transparent" />

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          COMPANY VALUES
      ====================================== */}

      <section className="relative overflow-hidden border-y border-[#c9a044]/20 bg-[#100d08] px-6 py-24 lg:px-12 lg:py-28">

        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#c9a044]/[0.06] blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <div className="mb-5 flex items-center justify-center gap-4">

              <span className="h-px w-12 bg-[#c9a044]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
                What Defines Us
              </span>

              <span className="h-px w-12 bg-[#c9a044]" />

            </div>

            <h2 className="text-3xl font-black uppercase sm:text-5xl">
              OUR <span className="gold-text">VALUES</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
              The principles that have shaped our journey since 2008
              continue to guide how we do business and build relationships
              with our clients.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {values.map((value) => (

              <div
                key={value.number}
                className="group relative overflow-hidden rounded-xl border border-[#c9a044]/20 bg-[#17130c] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#d6a83e]/70 hover:shadow-[0_15px_40px_rgba(201,160,68,0.10)]"
              >

                <span className="absolute right-6 top-5 text-5xl font-black text-white/[0.035]">
                  {value.number}
                </span>

                {/* FONT AWESOME ICON */}
                <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#d6a83e]/30 bg-gradient-to-br from-[#d6a83e]/20 to-[#d6a83e]/[0.03] transition duration-300 group-hover:border-[#e9bd55] group-hover:bg-[#d6a83e]/20">

                  <FontAwesomeIcon
                    icon={value.icon}
                    className="h-7 w-7 text-[#e9bd55] transition duration-300 group-hover:scale-110"
                  />

                </div>

                <h3 className="mt-8 text-lg font-black uppercase tracking-wider text-white transition group-hover:text-[#e9bd55]">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {value.description}
                </p>

                <div className="mt-8 h-px w-full bg-gradient-to-r from-[#c9a044]/70 via-[#c9a044]/20 to-transparent transition group-hover:from-[#f2d17b]" />

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* =====================================
          FINAL BRAND STATEMENT
      ====================================== */}

      <section className="relative overflow-hidden border-y border-[#c9a044]/30 bg-[#120e07] px-6 py-24 text-center lg:px-12 lg:py-32">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,160,68,0.13),transparent_70%)]" />

        <div className="relative mx-auto max-w-4xl">

          <div className="mx-auto mb-8 h-px w-24 bg-[#d6a83e]" />

          <p className="text-[10px] font-bold uppercase tracking-[0.45em] text-[#d6b15c]">
            The Bushman Motors Promise
          </p>

          <h2 className="mt-7 text-3xl font-black uppercase leading-tight sm:text-5xl lg:text-6xl">

            Built On Hard Work.

            <span className="block gold-text">
              Driven By Trust.
            </span>

            Growing Across Africa.

          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-gray-400">
            Bushman Motors – Built on Hard Work. Driven by Trust.
            Growing Across Africa.
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-gray-400">
            From humble beginnings in 2008 to a growing African
            motor business, our journey continues.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/contact"
              className="rounded-md bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-8 py-4 text-xs font-black uppercase tracking-wider text-black transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#d6a83e]/20"
            >
              Get In Touch →
            </Link>

            <Link
              href="/#vehicles"
              className="rounded-md border border-[#d6a83e] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black"
            >
              Explore Vehicles
            </Link>

          </div>

          <div className="mx-auto mt-12 h-px w-24 bg-[#d6a83e]" />

        </div>

      </section>


      {/* =====================================
          ABOUT PAGE FOOTER
      ====================================== */}

      <footer className="border-t border-[#c9a044]/20 bg-[#080706] px-6 py-10 lg:px-12">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

          <Link href="/" className="flex items-center gap-3">

            <Image
              src="/bushman-motors-logo.png"
              alt="Bushman Motors"
              width={48}
              height={48}
              className="h-10 w-10 object-contain"
            />

            <div>
              <p className="text-xs font-black uppercase tracking-wider">
                BUSHMAN <span className="text-[#d6b15c]">MOTORS</span>
              </p>

              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em] text-gray-500">
                Quality | Trust | Performance
              </p>
            </div>

          </Link>

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              href="/"
              className="text-[10px] font-bold uppercase tracking-wider text-gray-400 transition hover:text-[#e9bd55]"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-[10px] font-bold uppercase tracking-wider text-[#e9bd55]"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className="text-[10px] font-bold uppercase tracking-wider text-gray-400 transition hover:text-[#e9bd55]"
            >
              Contact Us
            </Link>

          </div>

          <p className="text-[10px] tracking-wider text-gray-600">
            © 2026 BUSHMAN MOTORS. ALL RIGHTS RESERVED.
          </p>

        </div>

      </footer>

    </main>
  );
}
