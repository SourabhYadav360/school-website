import React from "react";

import { Outlet, useNavigate } from "react-router";

const events = [
  {
    id: 1,
    title: "Annual Function",
    date: "15 December 2024",
    slug: "annual",
    image:
      "https://media.istockphoto.com/id/2199797639/photo/holi-festival.jpg?s=612x612&w=0&k=20&c=DTv0LUuDUUZIu_Fc3OGgjS6bka3WjT-kOa7suDmTZEg=",
    description:
      "A grand celebration showcasing students’ talents through dance, music, and drama."
  },
  {
    id: 2,
    title: "Sports Day",
    date: "20 January 2025",
     slug: "sports",
    image:
      "https://media.istockphoto.com/id/97652036/photo/hook-shot.jpg?s=612x612&w=0&k=20&c=aqbQjzajrJQq1OCO8mIYDBGd76ZB_3liRP9liAwpuQQ=",
    description:
      "A day full of energy, teamwork, and sportsmanship with various indoor and outdoor games."
  },
  {
    id: 3,
    title: "Science Exhibition",
    date: "10 February 2025",
     slug: "science",
    image:
      "https://media.istockphoto.com/id/2192763820/photo/curious-indian-kids-using-a-microscope-and-test-tubes-in-a-playful-science-experiment-at.jpg?s=2048x2048&w=is&k=20&c=vJnq1GhJAfDq-jQq1wNrN0JeiyB0tFUB2JvGmMaOdg8=",
    description:
      "Students present innovative science projects to encourage curiosity and creativity."
  }
];



function Events() {
   const navigate = useNavigate()
  return (
    <section id="events" className="mt-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-blue-800">
          SCHOOL EVENTS
          <span className="block h-[3px] w-16 bg-blue-700 mx-auto mt-2"></span>
        </h1>
        <p className="text-gray-600 mt-3">
          Celebrating learning, creativity, and excellence beyond classrooms.
        </p>
      </div>
      

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* Image */}
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-5">
              <p className="text-sm text-blue-600 font-medium">
                {event.date}
              </p>
              <h2 className="text-xl font-semibold mt-1">
                {event.title}
              </h2>
              <p className="text-gray-600 text-sm mt-2">
                {event.description}
              </p>
            </div>
             <button onClick={() => navigate(`/events/${event.slug}`)} className='ml-4 mb-2 px-4 py-2 border rounded bg-blue-500 text-white'>View Detels</button>
          </div>
        ))}
        
      </div>
     
    

    </section>
    
  );
}

export default Events;
