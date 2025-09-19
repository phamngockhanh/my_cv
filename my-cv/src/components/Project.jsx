// src/components/Projects.jsx
import { useState } from "react";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    title: "Recipe Management Platform",
    description:
      "Develop a web platform for users to browse, buy, and access both physical and digital recipes and cookbooks." +
      "The platform includes features for recipe collection management, physical book orders, and eBook reading.",
    images: [
      "project/recipe/recipe.png",
      "project/recipe/1.png",
      "project/recipe/2.png",
      "project/recipe/becomeseller.png",
      "project/recipe/comment.png",
      "project/recipe/detail.png",
      "project/recipe/detail2.png",
    ],
    tags: [
      ".NET Framework",
      ".NET Core",
      ".NET API",
      "ReactJS",
      "SQL Server",
      "Firebase Storage",
    ],
    tasks: [
      "Analyze and gather project requirements.",
      "Integrate Firebase SDK to handle image uploads and retrieval in the application.",
      "Provide user support for technical issues related to recipe submissions, purchases, or content access.",
      "Develop functionality for adding, editing, deleting, and viewing book and recipe details.",
      "Integrate third-party APIs for image-to-text conversion (Tesseract OCR) and Google authentication.",
    ],
    tech: [
      ".NET Framework",
      ".NET Core",
      ".NET API",
      "ReactJS",
      "SQL Server",
      "Firebase Storage",
    ],
    startDate: "July 2024",
    endDate: "Dec 2024",
  },

  {
    title: "Hospital Management System",
    description:
      "A web application for managing and storing patient records related to medical consultations and treatments at the hospital." +
      "It helps staff easily add, update, and access patient information securely and efficiently.",
    tasks: [
      "Allows the department head to assign nurses and doctors to take care of and manage specific patients.",
      "Allows doctors to conduct daily examinations and prescribe appropriate medications depending on the patient's health status.",
      "Enables nurses to view doctors’ prescriptions and track patients' daily medication progress. This data supports doctors in evaluating the patient’s recovery.",
      "Allows patients to request and receive hospital fee loans to cover medical expenses.",
    ],
    images: [
      "project/hospital/hospital.png",
      "https://via.placeholder.com/150x100/9b59b6",
      "https://via.placeholder.com/150x100/7f8c8d",
    ],
    tags: ["Spring Data Jpa", "Thymeleaf", "MySQL"],
    tech: ["Spring Data Jpa", "Thymeleaf", "MySQL"],
    startDate: "Jun 2025",
    endDate: "July 2025",
  },
  {
    title: "Auto Marketing System",
    description:
      "Auto marketing is oriented toward customer segments that utilize social platforms for activities such as content posting and attracting users to their systems or programs. " +
      "The system employs AI-driven chatbots to generate images and render content tailored to customer requirements, while also providing strategic solutions and scheduling frameworks designed to enhance user engagement with the system.",
    tasks: [
      "Authentication & Account Linking: Users authenticate via Facebook, and the system securely stores access tokens to maintain session validity.",
      "Access Management: The system requests the necessary permissions (e.g., pages_manage_posts, pages_show_list), displays all Pages/Groups the user manages, and stores them for future operations.",
      "Content Creation: Users can compose posts with text, images, or videos, and customize the content to match their requirements.",
      "Post Scheduling: Posts can be scheduled with a specific date, time, and designated Page, enabling flexible content management.",
      "Automated Posting: The server automatically checks for scheduled posts at fixed intervals, publishes them through the Facebook API, and notifies users via email about success or failure.",
      "Post Scheduling: Posts can be scheduled with a specific date, time, and designated Page, enabling flexible content management.",
      "Post Management & Analytics: The system provides post status updates and supports tracking of engagement metrics such as likes, comments, and shares (with additional permissions if required).",
    ],
    images: [
      "project/automarketing/automarketing.png",
      "https://via.placeholder.com/150x100/2980b9",
      "https://via.placeholder.com/150x100/1abc9c",
    ],
    tags: ["Web", "AI", "Marketing"],
    tech: ["ReactJS", "Spring boot", "MySQL", "chatGPT API.", "Facebook API"],
    startDate: "July 2025",
    endDate: "Aug 2025",
  },
];

export default function Projects() {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (idx) => {
    setCurrentIndex(idx);
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  const nextProject = () =>
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  const prevProject = () =>
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));

  return (
    <div className="space-y-8 p-4 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold border-b-2 border-orange-300 pb-2 mb-3 text-orange-900">
        Projects
      </h2>
      <div className="flex flex-col gap-6">
        {projects.map((project, idx) => (
          <div
            key={idx}
            onClick={() => openModal(idx)}
            className="group flex bg-white rounded-xl shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-1 cursor-pointer overflow-hidden"
          >
            {/* Ảnh bên trái */}
            <div className="w-1/3 relative overflow-hidden">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Nội dung bên phải */}
            <div className="w-2/3 p-5">
              <h3 className="font-semibold text-lg mb-2 text-gray-800">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <ProjectModal
          project={projects[currentIndex]}
          onClose={closeModal}
          onNext={nextProject}
          onPrev={prevProject}
        />
      )}
    </div>
  );
}
