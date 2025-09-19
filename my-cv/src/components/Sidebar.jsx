import {
  CheckCircleIcon,
  AcademicCapIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";
import { DiReact, DiJava, DiDatabase } from "react-icons/di"; // từ Devicons
import { SiTailwindcss, SiDotnet } from "react-icons/si"; // bỏ SiCsharp vì không có

const rewards = [
  { title: "FPT University", subtitle: "Jan 2022 – Mar 2025" },
  { title: "TOEIC 550-600", subtitle: "English Proficiency" },
  { title: "JLPT N3", subtitle: "Japanese Proficiency" },
];

const softSkills = [
  "Communication",
  "Teamwork",
  "Problem-solving",
  "Time Management",
  "Adaptability",
];

const technicalSkills = [
  {
    name: "C# (.NET, ASP.NET Core)",
    icon: <SiDotnet className="w-6 h-6 text-purple-600" />, // thay SiCsharp = SiDotnet
  },
  {
    name: "Java (Spring Boot)",
    icon: <DiJava className="w-6 h-6 text-red-600" />,
  },
  {
    name: "ReactJS & Tailwind",
    icon: <DiReact className="w-6 h-6 text-blue-500" />,
  },
  {
    name: "SQL / Database Design",
    icon: <DiDatabase className="w-6 h-6 text-green-600" />,
  },
];


const languages = ["English (TOEIC 550-600)", "Japanese (JLPT N3)"];

export default function Sidebar() {
  return (
    <div className="space-y-8 p-4 bg-orange-50 rounded-lg shadow-md">
      {/* Technical Skills */}
      <div>
        <h2 className="text-2xl font-bold border-b-2 border-orange-300 pb-2 mb-3 text-orange-900">
          Skills
        </h2>
        <ul className="space-y-2 text-lg text-orange-800">
          {technicalSkills.map((skill, idx) => (
            <li key={idx} className="flex items-center gap-2">
              {skill.icon}
              {skill.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Soft Skills */}
      <div>
        <h2 className="text-2xl font-bold border-b-2 border-orange-300 pb-2 mb-3 text-orange-900">
          Soft Skills
        </h2>
        <ul className="space-y-2 text-lg text-orange-800">
          {softSkills.map((skill, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-orange-600 flex-shrink-0" />
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Languages */}
      <div>
        <h2 className="text-2xl font-bold border-b-2 border-orange-300 pb-2 mb-3 text-orange-900">
          Languages
        </h2>
        <ul className="space-y-2 text-lg text-orange-800">
          {languages.map((lang, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <GlobeAltIcon className="w-5 h-5 text-orange-600 flex-shrink-0" />
              {lang}
            </li>
          ))}
        </ul>
      </div>

      {/* Rewards / Education */}
      <div>
        <h2 className="text-2xl font-bold border-b-2 border-orange-300 pb-2 mb-3 text-orange-900">
          Rewards / Education
        </h2>
        <ul className="space-y-3">
          {rewards.map((r, index) => (
            <li
              key={index}
              className="bg-orange-100 p-3 rounded-lg shadow-md hover:bg-orange-200 transition-colors flex items-start gap-3"
            >
              <AcademicCapIcon className="w-6 h-6 text-orange-700 flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-orange-900 text-lg">
                  {r.title}
                </p>
                <p className="text-orange-700 text-sm">{r.subtitle}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
