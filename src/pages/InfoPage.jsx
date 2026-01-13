import React from "react";
import { Users, GraduationCap, School } from "lucide-react";

const Info = [
  {
    id: 1,
    value: "30+",
    title: "Qualified Teachers",
    description: "Experienced and caring teachers focused on student growth.",
    icon: <GraduationCap size={32} />,
  },
  {
    id: 2,
    value: "1500+",
    title: "Students",
    description: "Strong academic foundation with modern teaching methods.",
    icon: <Users size={32} />,
  },
  {
    id: 3,
    value: "25+",
    title: "Class Rooms",
    description: "Secure, disciplined, and student-friendly environment.",
    icon: <School size={32} />,
  },
];

function InfoPage() {
  return (
    <div className="grid grid-cols-1  gap-6 mt-10">
      {Info.map((e) => (
        <div
          key={e.id}
          className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center hover:shadow-lg transition md:sticky md:top-10"
        >
          {/* Icon */}
          <div className="bg-blue-100 text-blue-600 p-4 rounded-full mb-4">
            {e.icon}
          </div>

          {/* Value */}
          <h1 className="text-3xl font-bold text-blue-700">
            {e.value}
          </h1>

          {/* Title */}
          <h2 className="text-lg font-semibold mt-2">
            {e.title}
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-sm mt-2">
            {e.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default InfoPage;
