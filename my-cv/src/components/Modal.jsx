    // src/components/Modal.js
export default function Modal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-lg w-full relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          ✖
        </button>
        <img src={project.image} alt={project.title} className="rounded mb-4" />
        <h2 className="text-xl font-bold mb-2">{project.title}</h2>
        <p className="text-gray-700">{project.description}</p>
      </div>
    </div>
  );
}
