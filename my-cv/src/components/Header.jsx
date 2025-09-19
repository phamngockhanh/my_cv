import { Github, Facebook, Mail } from "lucide-react";

export default function Header() {
  return (
    <div className="bg-orange-200 text-orange-900 p-8 flex flex-col md:flex-row items-center md:items-start gap-8">
      {/* Ảnh Profile */}
      <img
        src="private/_RIC2652 copy.jpg"
        alt="Profile"
        className="rounded-full w-48 h-48 object-contain border-4 border-orange-300 shadow-lg bg-white"
      />

      <div className="flex flex-col md:flex-1 gap-6">
        {/* Thông tin cá nhân */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            Pham Ngoc Khanh
          </h1>
          <p className="text-orange-700 font-semibold mt-2 text-2xl md:text-3xl">
            Software Engineer
          </p>
          <p className="mt-4 max-w-lg text-lg md:text-xl leading-relaxed">
            Passionate software engineer with experience in C#, React, and SQL.
            I enjoy building projects that solve real-world problems and
            continuously learning new technologies.
          </p>
        </div>

        {/* Mạng xã hội */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center md:justify-start mt-2">
          <a
            href="https://www.facebook.com/ngoc.khanh.66508/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white text-blue-600 hover:bg-blue-50 transition"
          >
            <Facebook size={24} />
            <span className="font-medium">Facebook</span>
          </a>

          <a
            href="https://github.com/phamngockhanh"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white text-gray-800 hover:bg-gray-100 transition"
          >
            <Github size={24} />
            <span className="font-medium">GitHub</span>
          </a>

          <a
            href="mailto:ngockhanhpham8a@gmail.com"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white text-red-600 hover:bg-red-50 transition"
          >
            <Mail size={24} />
            <span className="font-medium">Gmail</span>
          </a>
        </div>
      </div>
    </div>
  );
}
