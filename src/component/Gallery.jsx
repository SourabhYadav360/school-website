import React from "react";

const galleryImages = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    title: "Classroom Learning",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
    title: "Sports Day",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1544717305-996b815c338c",
    title: "Annual Function",
  },
  {
    id: 4,
    img: "https://media.istockphoto.com/id/1216057029/photo/funny-scientist-girl-mixing-chemical-flasks.jpg?s=612x612&w=0&k=20&c=IWByYUWYr5qw_RnyyQvFdJ__Sjv98_CjNZimQdMh8EY=",
    title: "Science Exhibition",
  },
  {
    id: 5,
    img: "https://media.istockphoto.com/id/1639086148/photo/odissi-pose-photoshoot.jpg?s=612x612&w=0&k=20&c=cQnoU1pG2D7uRJAGFlU7zXoxTxfLMWcoVHmyG3E3clc=",
    title: "Cultural Program",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    title: "Library Time",
  },
];

function Gallery() {
  return (
    <section id="gallery" className="mt-20">

      {/* HEADING */}
      <div className="pb-6">
        <h1 className="text-3xl font-bold text-blue-800 text-center">
          SCHOOL GALLERY
          <span className="block h-[3px] w-16 bg-blue-700 mx-auto mt-2"></span>
        </h1>

        <p className="text-center text-gray-600 mt-3 max-w-2xl mx-auto">
          Moments that reflect learning, creativity, discipline, and joyful
          school life.
        </p>
      </div>

      {/* GALLERY GRID */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryImages.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl shadow-md
                       hover:shadow-xl transition duration-500"
          >
            {/* IMAGE */}
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-64 object-cover
                         group-hover:scale-110 transition duration-700"
            />

            {/* OVERLAY (desktop hover) */}
            <div
              className="absolute inset-0 bg-black/40
                         opacity-0 md:group-hover:opacity-100
                         transition duration-500"
            ></div>

            {/* TITLE + BUTTON */}
            <div
              className="
                absolute bottom-4 left-4 right-4
                flex justify-between items-center
                text-white font-semibold text-lg

                opacity-100 translate-y-0
                md:opacity-0 md:translate-y-6
                md:group-hover:opacity-100
                md:group-hover:translate-y-0

                transition duration-500
              "
            >
              {item.title}

              <button className="bg-blue-500 px-4 py-2 rounded-2xl text-sm hover:bg-blue-600">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Gallery;
