
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowRight,
  faEnvelope,
  faLocationDot,
  faPhone,
  faCheck,
  faPaperPlane,
  faComments,
  faTools,
  faShieldHalved,
  faBars,
  faXmark,
  faHouse,
  faCar,
  faStore,
  faCircleInfo,
} from "@fortawesome/free-solid-svg-icons";

import {
  faWhatsapp,
  faFacebookF,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";

// ============================================
// BUSINESS CONTACT DETAILS
// ============================================

const WHATSAPP_NUMBER = "27655241086";

const EMAIL_ADDRESS = "bushmanenterprises@icloud.com";

// Replace these placeholder URLs with the actual
// Bushman Motors social media profile URLs.

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61590325216101",
    icon: faFacebookF,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/bushmanmotors?ig_mid=767E172B-800F-4546-9E6F-20A3D51E37B3&utm_source=igweb",
    icon: faInstagram,
  },
  {
    name: "WhatsApp",
    url: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: faWhatsapp,
  },
];

// ============================================
// CONTACT PAGE
// ============================================

export default function ContactPage() {

    const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "Vehicle Enquiry",
    vehicle: "",
    message: "",
  });

  const [errors, setErrors] = useState("");

  const whatsappMessage =
    "Hello Bushman Motors! I would like to make an enquiry.";

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // ==========================================
  // FORM HANDLING
  // ==========================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors("");

    if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER.includes("X")) {
      setErrors(
        "Please configure the dealership WhatsApp number before submitting enquiries."
      );
      return;
    }

    const message = `
BUSHMAN MOTORS - CUSTOMER ENQUIRY

Customer Name: ${formData.fullName}
Email Address: ${formData.email}
Contact Number: ${formData.phone}

Enquiry Type: ${formData.subject}
Vehicle of Interest: ${formData.vehicle || "Not specified"}

Message:
${formData.message}

Thank you.
    `;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };


  // ==========================================
  // REUSABLE SOCIAL LINKS
  // ==========================================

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
          CONTACT PAGE HERO
      ====================================== */}

      <section className="relative overflow-hidden border-b border-[#d6a83e]/30 bg-[#100c07] px-6 py-20 lg:px-12 lg:py-28">

        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#d6a83e]/10 blur-[120px]" />

        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#d6a83e]/5 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* BREADCRUMB */}

          <div className="mb-10 flex items-center gap-3 text-xs font-bold uppercase tracking-widest">

            <Link
              href="/"
              className="text-gray-500 transition hover:text-[#e9bd55]"
            >
              Home
            </Link>

            <span className="text-[#d6a83e]">/</span>

            <span className="text-[#e9bd55]">
              Contact Us
            </span>

          </div>

          <div className="max-w-3xl">

            <div className="flex items-center gap-4">

              <div className="h-14 w-1 bg-gradient-to-b from-[#f5d77f] to-[#a87517]" />

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#d6a83e]">
                  We Are Here To Help
                </p>

                <h1 className="mt-3 text-4xl font-black uppercase sm:text-6xl lg:text-7xl">
                  Get In <span className="gold-text">Touch.</span>
                </h1>

              </div>

            </div>

            <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Have questions about a vehicle? Interested in purchasing
              your next car? Our team at Bushman Motors is ready to
              assist you. Reach out to us through WhatsApp or send
              us an enquiry.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-md bg-[#25D366] px-7 py-4 text-xs font-black uppercase tracking-wider text-black transition hover:-translate-y-1 hover:bg-[#1ebe5d]"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                Chat With Us
              </a>

              <a
                href="#contact-form"
                className="flex items-center gap-3 rounded-md border border-[#d6a83e] px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#e9bd55] transition hover:bg-[#d6a83e] hover:text-black"
              >
                Send An Enquiry
                <FontAwesomeIcon icon={faArrowRight} />
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          WHATSAPP CONTACT CENTRE
      ====================================== */}

      <section className="px-6 py-20 lg:px-12 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-2xl border border-[#d6a83e]/40 bg-gradient-to-br from-[#211909] via-[#120f09] to-[#080706] p-8 shadow-[0_15px_50px_rgba(214,168,62,0.08)] md:p-14">

            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#d6a83e]/10 blur-[100px]" />

            <div className="relative z-10 grid items-center gap-12 md:grid-cols-2">

              {/* WHATSAPP INTRODUCTION */}

              <div>

                <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-green-500/30 bg-green-500/10 px-5 py-3">

                  <span className="flex h-3 w-3 rounded-full bg-green-500" />

                  <span className="text-xs font-bold uppercase tracking-widest text-green-400">
                    WhatsApp Contact Centre
                  </span>

                </div>

                <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl">

                  Let's Talk About

                  <span className="block text-[#e9bd55]">
                    Your Next Vehicle.
                  </span>

                </h2>

                <p className="mt-6 max-w-lg leading-8 text-gray-400">
                  Get in touch with Bushman Motors directly through
                  WhatsApp. Ask about available vehicles, pricing,
                  specifications or arrange a viewing.
                </p>

                <div className="mt-8 space-y-5">

                  {[
                    "Direct communication with the dealership",
                    "Ask questions about vehicle availability",
                    "Request assistance with your purchase",
                  ].map((item) => (

                    <div key={item} className="flex items-center gap-4">

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-black text-[#e9bd55]">
                        <FontAwesomeIcon icon={faCheck} />
                      </span>

                      <p className="text-sm text-gray-300">
                        {item}
                      </p>

                    </div>

                  ))}

                </div>

              </div>


              {/* WHATSAPP CTA CARD */}

              <div className="flex justify-center">

                <div className="w-full max-w-sm rounded-2xl border border-[#d6a83e]/30 bg-black/70 p-8 text-center shadow-2xl">

                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">

                    <FontAwesomeIcon
                      icon={faWhatsapp}
                      className="text-5xl text-[#25D366]"
                    />

                  </div>

                  <h3 className="mt-6 text-2xl font-black uppercase">
                    Chat With Us
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    Start a WhatsApp conversation with Bushman Motors
                    and let us help you find your perfect vehicle.
                  </p>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#25D366] px-6 py-4 font-black uppercase tracking-wider text-black transition hover:-translate-y-1 hover:bg-[#1ebe5d] hover:shadow-lg hover:shadow-green-500/20"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                    Chat On WhatsApp
                  </a>

                  <p className="mt-5 text-xs text-gray-500">
                    Available through WhatsApp
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          CONTACT FORM
      ====================================== */}

      <section
        id="contact-form"
        className="scroll-mt-32 border-y border-[#d6a83e]/20 bg-[#100d08] px-6 py-24 lg:px-12"
      >

        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          {/* FORM INTRODUCTION */}

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#d6a83e]">
              Send Us An Enquiry
            </p>

            <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl">

              We'd Love To

              <span className="block gold-text">
                Hear From You.
              </span>

            </h2>

            <p className="mt-7 max-w-lg leading-8 text-gray-400">
              Complete the contact form with your details and enquiry.
              When you submit, WhatsApp will open with your information
              already prepared as a message to Bushman Motors.
            </p>

            {/* CONTACT INFORMATION */}

            <div className="mt-10 space-y-7">

              {/* EMAIL */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-[#e9bd55]">

                  <FontAwesomeIcon icon={faEnvelope} className="text-lg" />

                </div>

                <div>

                  <h4 className="font-bold text-white">
                    Email Us
                  </h4>

                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="mt-2 block text-sm text-gray-400 transition hover:text-[#e9bd55]"
                  >
                    {EMAIL_ADDRESS}
                  </a>

                </div>

              </div>


              {/* LOCATION */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-[#e9bd55]">

                  <FontAwesomeIcon icon={faLocationDot} className="text-lg" />

                </div>

                <div>

                  <h4 className="font-bold text-white">
                    Our Location
                  </h4>

                  <p className="mt-2 text-sm text-gray-400">
                    2 De la Rey Road, Sandton, Gauteng, 2191, South Africa
                  </p>

                </div>

              </div>


              {/* WHATSAPP */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-[#e9bd55]">

                  <FontAwesomeIcon icon={faPhone} className="text-lg" />

                </div>

                <div>

                  <h4 className="font-bold text-white">
                    WhatsApp Enquiries
                  </h4>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm text-gray-400 transition hover:text-[#e9bd55]"
                  >
                    +27 65 524 1086
                  </a>

                </div>

              </div>


              {/* CONTACT PREFERENCE */}

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-[#e9bd55]">

                  <FontAwesomeIcon icon={faComments} className="text-lg" />

                </div>

                <div>

                  <h4 className="font-bold text-white">
                    Contact Preference
                  </h4>

                  <p className="mt-2 text-sm text-gray-400">
                    Send us your enquiry through WhatsApp.
                  </p>

                </div>

              </div>

            </div>


            {/* TRUST MESSAGE */}

            <div className="mt-12 flex items-center gap-4 border-l-2 border-[#d6a83e] bg-[#17130c] p-5">

              <FontAwesomeIcon
                icon={faShieldHalved}
                className="text-2xl text-[#e9bd55]"
              />

              <p className="text-xs leading-6 text-gray-400">
                At Bushman Motors, we value honesty, transparency
                and lasting relationships with our clients.
              </p>

            </div>

          </div>


          {/* CONTACT FORM CARD */}

          <div className="rounded-xl border border-[#d6a83e]/25 bg-[#17130c] p-6 shadow-2xl md:p-9">

            <div className="mb-8 border-b border-[#d6a83e]/20 pb-5">

              <div className="flex items-center gap-3">

                <FontAwesomeIcon
                  icon={faPaperPlane}
                  className="text-xl text-[#e9bd55]"
                />

                <h3 className="text-2xl font-black uppercase">
                  Contact Form
                </h3>

              </div>

              <p className="mt-2 text-xs text-gray-500">
                Complete the fields below to send your enquiry.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* FULL NAME */}

              <div>

                <label htmlFor="fullName" className="form-label">
                  Full Name *
                </label>

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="form-input"
                />

              </div>


              {/* EMAIL AND PHONE */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div>

                  <label htmlFor="email" className="form-label">
                    Email Address *
                  </label>

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="example@email.com"
                    className="form-input"
                  />

                </div>

                <div>

                  <label htmlFor="phone" className="form-label">
                    Phone Number *
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Your contact number"
                    className="form-input"
                  />

                </div>

              </div>


              {/* ENQUIRY TYPE */}

              <div>

                <label htmlFor="subject" className="form-label">
                  Enquiry Type *
                </label>

                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                >
                  <option>Vehicle Enquiry</option>
                  <option>Vehicle Availability</option>
                  <option>Vehicle Pricing</option>
                  <option>Vehicle Finance</option>
                  <option>Vehicle Trade-In</option>
                  <option>Corporate Lift Club</option>
                  <option>Car Rental</option>
                  <option>General Enquiry</option>
                  <option>Other</option>
                </select>

              </div>


              {/* VEHICLE */}

              <div>

                <label htmlFor="vehicle" className="form-label">
                  Vehicle of Interest
                </label>

                <input
                  id="vehicle"
                  type="text"
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  placeholder="e.g. Toyota Fortuner, BMW 320d..."
                  className="form-input"
                />

              </div>


              {/* MESSAGE */}

              <div>

                <label htmlFor="message" className="form-label">
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us how we can assist you..."
                  className="form-input resize-none"
                />

              </div>


              {/* ERROR MESSAGE */}

              {errors && (

                <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                  {errors}
                </p>

              )}


              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-6 py-4 font-black uppercase tracking-wider text-black transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#d6a83e]/20"
              >

                <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />

                Send Enquiry Through WhatsApp

                <FontAwesomeIcon icon={faArrowRight} />

              </button>

              <p className="text-center text-[11px] leading-5 text-gray-500">
                Your enquiry details will be included in a WhatsApp
                message. You will need to send the prepared message
                in WhatsApp to complete your enquiry.
              </p>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================
          SOCIAL MEDIA SECTION
      ====================================== */}

      <section className="relative overflow-hidden border-b border-[#d6a83e]/20 bg-gradient-to-br from-[#17120a] to-[#080706] px-6 py-20 lg:px-12">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d6a83e]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">

            <span className="h-px w-12 bg-[#d6a83e]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#d6b15c]">
              Stay Connected
            </span>

            <span className="h-px w-12 bg-[#d6a83e]" />

          </div>

          <h2 className="text-3xl font-black uppercase sm:text-5xl">

            Follow Our

            <span className="block gold-text">
              Journey.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400">
            Connect with Bushman Motors on social media to keep up
            with our latest vehicles, company updates and automotive
            opportunities.
          </p>


          {/* SOCIAL MEDIA ICONS */}

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

            {SOCIAL_LINKS.map((social) => (

              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Bushman Motors on ${social.name}`}
                title={social.name}
                className="group flex h-16 w-16 items-center justify-center rounded-xl border border-[#d6a83e]/30 bg-[#17130c] text-[#d6b15c] shadow-lg transition duration-300 hover:-translate-y-2 hover:border-[#e9bd55] hover:bg-[#d6a83e] hover:text-black hover:shadow-[0_10px_30px_rgba(214,168,62,0.15)]"
              >

                <FontAwesomeIcon
                  icon={social.icon}
                  className="text-2xl transition group-hover:scale-110"
                />

              </a>

            ))}

          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">

            {SOCIAL_LINKS.map((social) => (

              <span
                key={social.name}
                className="text-[10px] font-bold uppercase tracking-widest text-gray-500"
              >
                {social.name}
              </span>

            ))}

          </div>

          <div className="mx-auto mt-12 h-px max-w-xs bg-gradient-to-r from-transparent via-[#d6a83e]/50 to-transparent" />

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-[#d6b15c]">
            Quality | Trust | Performance
          </p>

        </div>

      </section>


      {/* =====================================
          BOTTOM BRAND SECTION
      ====================================== */}

      <footer className="border-t border-[#c9a044]/20 bg-[#080706] px-6 py-12 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-10 md:grid-cols-3">

            {/* COMPANY BRANDING */}

            <div>

              <Link href="/" className="inline-flex items-center gap-3">

                <Image
                  src="/bushman-motors-logo.png"
                  alt="Bushman Motors"
                  width={65}
                  height={65}
                  className="h-14 w-14 object-contain"
                />

                <div>

                  <h3 className="text-sm font-black uppercase tracking-wider">
                    BUSHMAN <span className="text-[#d6b15c]">MOTORS</span>
                  </h3>

                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.25em] text-gray-500">
                    Quality | Trust | Performance
                  </p>

                </div>

              </Link>

              <p className="mt-6 max-w-xs text-xs leading-7 text-gray-500">
                Built on hard work. Driven by trust. Growing across Africa.
                Your trusted connection to quality vehicles and automotive
                services.
              </p>

            </div>


            {/* QUICK LINKS */}

            <div>

              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#d6b15c]">
                Quick Links
              </h4>

              <div className="mt-6 space-y-4">

                <Link
                  href="/"
                  className="block text-xs text-gray-400 transition hover:text-[#e9bd55]"
                >
                  Home
                </Link>

                <Link
                  href="/#vehicles"
                  className="block text-xs text-gray-400 transition hover:text-[#e9bd55]"
                >
                  Browse Vehicles
                </Link>

                <Link
                  href="/about"
                  className="block text-xs text-gray-400 transition hover:text-[#e9bd55]"
                >
                  About Us
                </Link>

                <Link
                  href="/contact"
                  className="block text-xs text-[#e9bd55]"
                >
                  Contact Us
                </Link>

              </div>

            </div>


            {/* CONTACT AND SOCIAL */}

            <div>

              <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#d6b15c]">
                Connect With Us
              </h4>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="mt-6 flex items-center gap-3 text-xs text-gray-400 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-[#d6b15c]"
                />
                {EMAIL_ADDRESS}
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center gap-3 text-xs text-gray-400 transition hover:text-[#e9bd55]"
              >
                <FontAwesomeIcon
                  icon={faWhatsapp}
                  className="text-[#25D366]"
                />
                WhatsApp Enquiries
              </a>

              <div className="mt-7 flex gap-3">

                {SOCIAL_LINKS.map((social) => (

                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6a83e]/30 text-[#d6b15c] transition hover:bg-[#d6a83e] hover:text-black"
                  >

                    <FontAwesomeIcon icon={social.icon} />

                  </a>

                ))}

              </div>

            </div>

          </div>


          {/* COPYRIGHT */}

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">

            <p className="text-[10px] tracking-wider text-gray-600">
              © 2026 BUSHMAN MOTORS. ALL RIGHTS RESERVED.
            </p>

            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d6a83e]">
              Built On Hard Work. Driven By Trust.
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
}
