// src/components/RewardModal.jsx
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { createPortal } from "react-dom";

export default function RewardModal({ reward, onClose, onNext, onPrev }) {
  if (!reward) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div
        className="bg-orange-50 p-8 rounded-xl max-w-4xl w-full relative shadow-xl
                   max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-orange-900 hover:text-orange-700"
          onClick={onClose}
        >
          <XMarkIcon className="w-7 h-7" />
        </button>

        {/* Reward Image */}
        {reward.image && (
          <div className="w-full flex items-center justify-center mb-6">
            <img
              src={reward.image}
              alt={reward.title}
              className="max-h-80 w-auto object-contain rounded-lg shadow"
            />
          </div>
        )}

        {/* Reward Info */}
        <h2 className="text-3xl font-bold mb-3 text-orange-900">
          {reward.title}
        </h2>
        <p className="text-orange-800 mb-2">{reward.subtitle}</p>
        {reward.type && (
          <p className="text-orange-600 text-sm mb-4">{reward.type}</p>
        )}
        {reward.description && (
          <p className="text-orange-700 text-sm mb-6">{reward.description}</p>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-4">
          <button
            onClick={onPrev}
            className="bg-orange-200 p-3 rounded-full hover:bg-orange-300 transition"
          >
            <ChevronLeftIcon className="w-7 h-7 text-orange-900" />
          </button>
          <button
            onClick={onNext}
            className="bg-orange-200 p-3 rounded-full hover:bg-orange-300 transition"
          >
            <ChevronRightIcon className="w-7 h-7 text-orange-900" />
          </button>
        </div>
      </div>
    </div>,
    document.body // 🚀 Portal ra ngoài root container
  );
}
