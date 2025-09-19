import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

export default function ProjectModal({ project, onClose, onNext, onPrev }) {
  const [mainImage, setMainImage] = useState(project.images[0]);
  const thumbRef = useRef(null);

  // Reset mainImage khi project thay đổi
  useEffect(() => {
    if (project?.images?.length > 0) {
      setMainImage(project.images[0]);
    }
  }, [project]);

  // Scroll thumbnails
  const scrollThumbnails = (direction) => {
    if (thumbRef.current) {
      const scrollAmount = thumbRef.current.clientWidth; // scroll 1 "page" (container width)
      thumbRef.current.scrollBy({
        left: direction === "next" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!project) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white p-10 rounded-2xl max-w-6xl w-full shadow-2xl z-50 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
          onClick={onClose}
        >
          <XMarkIcon className="w-8 h-8" />
        </button>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-[40%_60%] gap-10 items-start">
          {/* Left Column - Info */}
          <div>
            <h2 className="text-3xl font-bold mb-4 text-indigo-800">
              {project.title}
            </h2>
            <p className="text-gray-700 mb-6">{project.description}</p>
            {(project.startDate || project.endDate) && (
              <p className="text-sm text-gray-600 mb-6">
                <span className="font-semibold text-indigo-700">Timeline:</span>{" "}
                {project.startDate && <span>{project.startDate}</span>}
                {project.startDate && project.endDate && <span> – </span>}
                {project.endDate && <span>{project.endDate}</span>}
              </p>
            )}

            {/* Tasks */}
            {project.tasks && (
              <div className="bg-indigo-50 p-5 rounded-lg text-gray-800 text-sm mb-6 shadow-sm">
                <h3 className="font-semibold mb-2">Tasks:</h3>
                <ul className="list-disc list-inside space-y-1">
                  {project.tasks.map((task, idx) => (
                    <li key={idx}>{task}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech */}
            {project.tech && (
              <div className="bg-gray-100 p-5 rounded-lg text-gray-800 text-sm shadow-sm">
                <h3 className="font-semibold mb-2">Tech:</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-indigo-200 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Image Gallery */}
          <div className="flex flex-col items-center gap-4 w-full">
            {/* Main Image */}
            <div className="flex-1 flex items-center justify-center w-full max-h-[90vh]">
              <img
                src={mainImage}
                alt="Main project"
                className="w-auto max-h-[90vh] object-contain rounded-xl shadow-lg"
              />
            </div>

            {/* Thumbnail Carousel with Buttons */}
            <div className="relative flex items-center w-full mt-3">
              {/* Prev Button */}
              <button
                onClick={() => scrollThumbnails("prev")}
                className="absolute left-0 z-10 bg-gray-200 p-2 rounded-full hover:bg-gray-300"
              >
                <ChevronLeftIcon className="w-5 h-5 text-gray-800" />
              </button>

              {/* Thumbnails */}
              <div className="relative flex items-center w-full mt-3">
                {/* Thumbnail Container */}
                <div
                  ref={thumbRef}
                  className="flex gap-3 overflow-x-auto overflow-y-hidden scrollbar-hide scroll-smooth w-full px-10"
                >
                  {project.images.map((img, idx) => (
                    <div
                      key={idx}
                      className="flex-shrink-0 w-[calc((100%-5rem)/3)] h-28 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => setMainImage(img)}
                        className={`w-full h-full border-2 transition-transform duration-200 ${
                          img === mainImage
                            ? "border-indigo-500 scale-100 shadow-lg"
                            : "border-gray-200 hover:scale-105"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx}`}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={() => scrollThumbnails("next")}
                className="absolute right-0 z-10 bg-indigo-500 p-2 rounded-full hover:bg-indigo-600 text-white"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center items-center gap-2 mt-3">
              {project.images.map((img, idx) => (
                <span
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all ${
                    img === mainImage
                      ? "bg-indigo-500 scale-125"
                      : "bg-gray-300"
                  }`}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Buttons */}
      <button
        onClick={onPrev}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-gray-200 p-3 rounded-full hover:bg-gray-300 transition z-50"
      >
        <ChevronLeftIcon className="w-8 h-8 text-gray-800" />
      </button>
      <button
        onClick={onNext}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-indigo-500 p-3 rounded-full hover:bg-indigo-600 transition z-50"
      >
        <ChevronRightIcon className="w-8 h-8 text-white" />
      </button>
    </div>,
    document.body
  );
}
