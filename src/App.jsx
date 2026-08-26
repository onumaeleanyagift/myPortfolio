import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./layouts/NavBar";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectSection from "./sections/ProjectSection";
import PullRequest from "./sections/PullRequest";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";

import Admin from "./pages/Admin";
import AdminProjects from "./pages/AdminProjects";
import AdminExperience from "./pages/AdminExperience";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";

function Portfolio() {
  return (
    <>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectSection />
      <PullRequest />
      <ContactSection />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />

        <Route path="/oj-26-adm" element={<Admin />} />

        <Route
          path="/oj-26-adm/projects"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminProjects />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/oj-26-adm/experience"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <AdminExperience />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;