"use client";
import type React from "react";

import { ContactForm } from "@/components/shared/contact-form";
import { ContactInformation } from "@/components/shared/contact-information";

export function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 text-balance">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            Have questions about our products? Want to place a custom order?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-16 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          {/* Contact Form */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8">
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div className="bg-white/90 backdrop-blur-md  rounded-2xl p-8">
            <ContactInformation />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-medium text-foreground mb-2">
                  Where is your store located?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our store is located in DUKANI SANGEEN FATEH KADAL SGR, BEHIND G.M COLLAGE BABA DEMB SGR. You can find the
                  exact address on our “Contact Us” page or through Google Maps
                  by searching for “Aijaz Furnishers.”
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-medium text-foreground mb-2">
                  What are your store timings?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We’re open Monday to Saturday from 10:00 AM to 8:00 PM and on
                  Sundays from 11:00 AM to 6:00 PM. Holiday timings may vary.
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-medium text-foreground mb-2">
                  Do you provide home delivery or installation?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, we offer home delivery and installation services within
                  the local area. Delivery charges may apply depending on your
                  location and order size.
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-medium text-foreground mb-2">
                  Can I see product samples before buying?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Absolutely! You can visit our showroom to explore fabric
                  samples, materials, and product designs in person before
                  placing an order.
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-medium text-foreground mb-2">
                  Do you offer bulk orders or discounts for interior projects?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Yes, we provide special pricing and customization for bulk
                  orders, interior designers, and furnishing projects. Contact
                  us for quotations.
                </p>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-medium text-foreground mb-2">
                  How can I contact you for inquiries?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  You can reach us via phone, WhatsApp, or email listed on our
                  “Contact” page. Our team will be happy to assist you with your
                  requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Placeholder */}
      <section className="mb-12 container mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Find Us on the Map
        </h2>
        <div className="relative w-full rounded-xl overflow-hidden shadow-md flex items-center justify-center text-gray-600 text-lg border border-gray-100">
          <div className="mapouter">
            <div className="gmap_canvas">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d20295.908767298486!2d74.80694985307365!3d34.07810096992978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1852d1844b891%3A0xde0b5274f900db3c!2sAijaz%20Furnishers!5e0!3m2!1sen!2sin!4v1760437472869!5m2!1sen!2sin"
                width="100%"
                height="400"
                allowFullScreen
                title="Google map location of the shop"
                loading="lazy"
              ></iframe>
            </div>
            <style>
              {`.mapouter{position:relative;text-align:right;width:100%;height:400px;}.gmap_canvas {overflow:hidden;background:none!important;width:100%;height:400px;}.gmap_iframe {height:400px!important;}`}
            </style>
          </div>
          <span className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-4 bg-white bg-opacity-80 rounded-md">
            Interactive Map
          </span>
        </div>
      </section>
    </main>
  );
}
