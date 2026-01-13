import React from "react";
import InfoPage from "../pages/InfoPage";

function About() {
  return (
    <section className="mt-16">

      {/* HEADER */}
      <div className="flex flex-col items-center gap-4 text-center px-4">
        <h1 className="text-3xl font-bold text-blue-800">
          ABOUT US
          <span className="block h-[3px] w-16 bg-blue-700 mx-auto mt-2"></span>
        </h1>

        <p className="text-gray-600 md:w-[65%] leading-7">
          To create a nurturing learning environment that develops confident,
          knowledgeable, and responsible individuals.
        </p>
      </div>

      {/* MAIN SECTION */}
      <div className="mt-14 bg-blue-50 rounded-xl p-6 md:p-10
                      flex flex-col md:flex-row gap-10">

        {/* LEFT — STICKY ONLY DESKTOP */}
        <div className="md:w-1/2 md:sticky md:top-24 self-start">
          <h2 className="text-2xl font-bold text-blue-900">
            WHY JOIN <span className="text-blue-600">SONA MEMORIAL SCHOOL</span>
          </h2>

          <p className="mt-3 text-gray-600 leading-7">
            We believe in nurturing young minds with quality education, strong
            values, and a supportive environment to build a successful future.
          </p>
        </div>

        {/* RIGHT — SCROLLING CONTENT */}
        <div className="md:w-1/2 ">
          <InfoPage />
        </div>

      </div>
    </section>
  );
}

export default About;
