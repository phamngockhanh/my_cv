// src/components/EducationTimeline.jsx
import { GraduationCap, Briefcase } from "lucide-react";

const educationData = [
  {
    year: "2019 – 2021",
    title: "Study Abroad in Japan",
    description: "Studied and experienced Japanese culture.",
    icon: <Briefcase />,
  },
  {
    year: "2021 – 2025",
    title: "University",
    description:
      "Majored in Computer Science, focusing on software engineering and database management.",
    icon: <GraduationCap />,
  },
  {
    year: "2025",
    title: "CodeGym",
    description:
      "Completed a 6-month intensive coding bootcamp at CodeGym to sharpen programming skills.",
    icon: <Briefcase />,
  },
];

export default function EducationTimeline() {
  return (
    <div className="space-y-8 p-4 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold border-b-2 border-orange-300 pb-2 mb-3 text-orange-900">
        Education Timeline
      </h2>
      <div className="relative border-l-2 border-indigo-500 ml-6">
        {educationData.map((item, index) => (
          <div key={index} className="mb-10 ml-6">
            {/* Timeline dot */}
            <span className="absolute -left-3 flex items-center justify-center w-5 h-5 bg-indigo-500 rounded-full ring-4 ring-white">
              {item.icon && (
                <span className="text-white text-[10px]">{item.icon}</span>
              )}
            </span>
            {/* Content */}
            <div className="bg-indigo-50 p-3 rounded-lg shadow-sm w-[85%]">
              <h3 className="text-sm font-semibold text-indigo-700">
                {item.year}
              </h3>
              <p className="text-base font-medium text-gray-800">
                {item.title}
              </p>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
