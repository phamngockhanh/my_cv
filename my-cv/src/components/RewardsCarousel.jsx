// src/components/RewardsCarousel.jsx
import { useState } from "react";
import RewardModal from "./RewardModal";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const rewards = [
  {
    title: "FPT University",
    subtitle: "Jan 2022 – Mar 2025",
    type: "Education",
    description:
      "Studied Computer Science with focus on software engineering and database management.",
    image: "certificate/z6851153787183_fe266f9189a65e8685c7d15179307c6e.jpg",
  },
  {
    title: "TOEIC 550-600",
    subtitle: "English Proficiency",
    type: "Certificate",
    description:
      "Achieved intermediate English level with TOEIC score between 550-600.",
    image: "",
  },
  {
    title: "JLPT N3",
    subtitle: "Japanese Proficiency",
    type: "Certificate",
    description: "Achieved N3 level in Japanese Language Proficiency Test.",
    image: "certificate/z6851153757738_65a7d7833584f54ad94f06f013491d5a.jpg",
  },
  {
    title: "Best Student Award",
    subtitle: "2023",
    type: "Award",
    description:
      "Awarded best student of the year for academic and extracurricular achievements.",
    image: "",
  },
];

export default function RewardsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const prev = () =>
    setCurrentIndex((prev) => (prev === 0 ? rewards.length - 1 : prev - 1));
  const next = () =>
    setCurrentIndex((prev) => (prev === rewards.length - 1 ? 0 : prev + 1));
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const nextInModal = () =>
    setCurrentIndex((prev) => (prev === rewards.length - 1 ? 0 : prev + 1));
  const prevInModal = () =>
    setCurrentIndex((prev) => (prev === 0 ? rewards.length - 1 : prev - 1));

  return (
    <div className="bg-orange-50 p-4 rounded-xl shadow-md max-w-md mx-auto mt-6">
      {/* Carousel Card */}
      <div
        className="bg-white p-4 rounded-lg shadow-lg cursor-pointer transition transform hover:scale-105"
        onClick={openModal}
      >
        <div className="w-full h-48 flex items-center justify-center overflow-hidden rounded mb-2 bg-gray-100">
          <img
            src={rewards[currentIndex].image}
            alt={rewards[currentIndex].title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <p className="font-semibold text-orange-900 text-lg">
          {rewards[currentIndex].title}
        </p>
        <p className="text-orange-700 text-sm">
          {rewards[currentIndex].subtitle}
        </p>
        {rewards[currentIndex].type && (
          <p className="text-orange-600 text-xs mt-1">
            {rewards[currentIndex].type}
          </p>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-4">
        <button
          onClick={prev}
          className="bg-orange-200 p-2 rounded-full hover:bg-orange-300 transition"
        >
          <ChevronLeftIcon className="w-6 h-6 text-orange-900" />
        </button>
        <button
          onClick={next}
          className="bg-orange-200 p-2 rounded-full hover:bg-orange-300 transition"
        >
          <ChevronRightIcon className="w-6 h-6 text-orange-900" />
        </button>
      </div>

      {/* Indicators */}
      <div className="flex justify-center mt-3 space-x-2">
        {rewards.map((_, idx) => (
          <span
            key={idx}
            className={`w-3 h-3 rounded-full transition ${
              idx === currentIndex ? "bg-orange-400" : "bg-orange-200"
            }`}
          />
        ))}
      </div>

      {/* Modal */}
      {modalOpen && (
        <RewardModal
          reward={rewards[currentIndex]}
          onClose={closeModal}
          onNext={nextInModal}
          onPrev={prevInModal}
        />
      )}
    </div>
  );
}
