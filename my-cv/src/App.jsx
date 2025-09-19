// src/App.js
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Projects from "./components/Project";
import RewardsCarousel from "./components/RewardsCarousel";
import EducationTimeline from "./components/EducationTimeline";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl overflow-hidden border border-gray-200">
        <Header />
        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-6">
            <Sidebar />
            <RewardsCarousel />
          </div>
          <div className="md:col-span-2">
            <EducationTimeline />
            <Projects />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
