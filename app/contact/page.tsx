
"use client";

import { useState } from "react";
import Image from "next/image";

const WHATSAPP_NUMBER = "27785488233"; 
// Replace with your dealership WhatsApp number.
// Format: 27 followed by the number, without + or spaces.

export default function ContactPage() {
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

    if (WHATSAPP_NUMBER.includes("X")) {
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

  return (
    <main className="min-h-screen bg-[#080706] text-white">

      {/* PAGE HEADER */}
      <section className="relative overflow-hidden border-b border-[#d6a83e]/30 bg-[#100c07] px-6 py-20 lg:px-10">

        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#d6a83e]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#d6a83e]">
            We Are Here To Help
          </p>

          <h1 className="mt-5 text-4xl font-black uppercase sm:text-6xl">
            Get In <span className="gold-text">Touch.</span>
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-gray-400">
            Have questions about a vehicle? Interested in purchasing your
            next car? Our team at Bushman Motors is ready to assist you.
            Reach out to us through WhatsApp or send us an enquiry.
          </p>

          <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#e9bd55]">
            <a href="/" className="hover:text-white">Home</a>
            <span>/</span>
            <span className="text-gray-400">Contact Us</span>
          </div>

        </div>
      </section>

      {/* WHATSAPP CONTACT CENTRE */}
      <section className="px-6 py-20 lg:px-10">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden rounded-2xl border border-[#d6a83e]/40 bg-gradient-to-br from-[#211909] via-[#120f09] to-[#080706] p-8 shadow-[0_15px_50px_rgba(214,168,62,0.08)] md:p-14">

            {/* BACKGROUND EFFECT */}
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#d6a83e]/10 blur-[100px]" />

            <div className="relative z-10 grid items-center gap-10 md:grid-cols-2">

              {/* WHATSAPP TEXT */}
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

                <div className="mt-8 space-y-4">

                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-black text-[#e9bd55]">
                      ✓
                    </span>

                    <p className="text-sm text-gray-300">
                      Direct communication with the dealership
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-black text-[#e9bd55]">
                      ✓
                    </span>

                    <p className="text-sm text-gray-300">
                      Ask questions about vehicle availability
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-black text-[#e9bd55]">
                      ✓
                    </span>

                    <p className="text-sm text-gray-300">
                      Request assistance with your purchase
                    </p>
                  </div>

                </div>

              </div>

              {/* WHATSAPP CTA CARD */}
              <div className="flex justify-center">

                <div className="w-full max-w-sm rounded-2xl border border-[#d6a83e]/30 bg-black/70 p-8 text-center shadow-2xl">

                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">

                    <svg
                      viewBox="0 0 24 24"
                      className="h-12 w-12 fill-green-500"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.84 11.84 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.87 11.87 0 0 0 5.67 1.44h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.39-8.43ZM12.05 21.75a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.78.99 1.01-3.69-.24-.38a9.84 9.84 0 0 1-1.51-5.22c0-5.48 4.46-9.94 9.94-9.94 2.65 0 5.14 1.03 7.01 2.91a9.88 9.88 0 0 1 2.91 7.03c0 5.48-4.46 9.94-9.95 9.94Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.89-.8-1.49-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.48 1.07 2.91 1.22 3.11.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.22 1.36.19 1.87.11.57-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
                    </svg>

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
                    <span className="text-xl">☏</span>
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

      {/* CONTACT FORM */}
      <section className="border-y border-[#d6a83e]/20 bg-[#100d08] px-6 py-24 lg:px-10">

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

            <div className="mt-10 space-y-6">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-xl text-[#e9bd55]">
                  ✉
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Email Us
                  </h4>
                  <p className="mt-2 text-sm text-gray-400">
                    info@bushmanmotors.co.za
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-xl text-[#e9bd55]">
                  ◉
                </div>

                <div>
                  <h4 className="font-bold text-white">
                    Our Location
                  </h4>
                  <p className="mt-2 text-sm text-gray-400">
                    South Africa
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#d6a83e]/30 bg-[#1b160c] text-xl text-[#e9bd55]">
                  ◷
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
          </div>

          {/* FORM */}
          <div className="rounded-xl border border-[#d6a83e]/25 bg-[#17130c] p-6 shadow-2xl md:p-9">

            <div className="mb-8 border-b border-[#d6a83e]/20 pb-5">
              <h3 className="text-2xl font-black uppercase">
                Contact Form
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Complete the fields below to send your enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME */}
              <div>
                <label className="form-label">
                  Full Name *
                </label>

                <input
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
                  <label className="form-label">
                    Email Address *
                  </label>

                  <input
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
                  <label className="form-label">
                    Phone Number *
                  </label>

                  <input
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

              {/* SUBJECT */}
              <div>
                <label className="form-label">
                  Enquiry Type *
                </label>

                <select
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
                  <option>General Enquiry</option>
                  <option>Other</option>
                </select>
              </div>

              {/* VEHICLE */}
              <div>
                <label className="form-label">
                  Vehicle of Interest
                </label>

                <input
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
                <label className="form-label">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us how we can assist you..."
                  className="form-input resize-none"
                />
              </div>

              {/* ERRORS */}
              {errors && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                  {errors}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#f1cc69] to-[#b68120] px-6 py-4 font-black uppercase tracking-wider text-black transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#d6a83e]/20"
              >
                Send Enquiry Through WhatsApp →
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

      {/* BOTTOM CTA */}
      <section className="bg-[#080706] px-6 py-16 text-center">

        <Image
          src="/bushman-motors-logo.png"
          alt="Bushman Motors"
          width={110}
          height={110}
          className="mx-auto rounded-full"
        />

        <h2 className="mt-6 text-2xl font-black uppercase">
          BUSHMAN <span className="gold-text">MOTORS</span>
        </h2>

        <p className="mt-3 text-xs font-bold tracking-[0.3em] text-[#d6a83e]">
          QUALITY | TRUST | PERFORMANCE
        </p>

      </section>

    </main>
  );
}
