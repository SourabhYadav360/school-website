import React from "react";
import { Facebook, Instagram, Mail, Phone, MapPin, Youtube } from "lucide-react";

function Footer() {

   const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });
}

  return (
    <footer className="bg-blue-900 text-white mt-20">

      {/* TOP FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-12
                      grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* SCHOOL INFO */}
        <div>
          <h2 className="text-2xl font-bold mb-3">
            SONA MEMORIAL SCHOOL
          </h2>
          <p className="text-sm text-blue-100 leading-6">
            Providing quality education with strong values and discipline
            since 1999. We focus on academic excellence and holistic
            development of students.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-blue-100">
            <li onClick={() => scrollToSection("home")} className="hover:text-white cursor-pointer">Home</li>
            <li onClick={() => scrollToSection("about")} className="hover:text-white cursor-pointer">About Us</li>
            <li onClick={() => scrollToSection("events")} className="hover:text-white cursor-pointer">Events</li>
            <li onClick={() => scrollToSection("gallery")} className="hover:text-white cursor-pointer">Gallery</li>
            <li onClick={() => scrollToSection("contact")} className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Info</h3>

          <div className="flex items-start gap-2 text-blue-100 mb-2">
            <a href="https://maps.app.goo.gl/9t5tgVVE8ifGA2qn8"> <MapPin size={18} /></a>
            <p>Narmadapuram, Madhya Pradesh</p>
          </div>

          <div className="flex items-center gap-2 text-blue-100 mb-2">
            <Phone size={18} />
            <p>+91 98765 43210</p>
          </div>

          <div className="flex items-center gap-2 text-blue-100">
            <Mail size={18} />
            <p>sonaschool@email.com</p>
          </div>
        </div>

        {/* SOCIAL LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <div className="p-2 bg-blue-800 rounded-full cursor-pointer hover:bg-blue-700">
              <Facebook size={18} />
            </div>
            <div className="p-2 bg-blue-800 rounded-full cursor-pointer hover:bg-blue-700">
                <a href="https://www.instagram.com/sonamemorial?igsh=YmRwZ2ozMzlrdGNo"><Instagram size={18} /></a>
            </div>
            <div className="p-2 bg-blue-800 rounded-full cursor-pointer hover:bg-blue-700">
                 <a href="https://youtube.com/@sonamemorialpublicschool?si=casSE5H948vrGAty"> <Youtube size={18} /></a>
            </div>

          </div>
        </div>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-blue-700 text-center py-4 text-sm text-blue-200">
        © {new Date().getFullYear()} SONA Memorial Higher Secondary School.
        All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;
