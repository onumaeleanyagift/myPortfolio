import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import PortfolioLayout from "./components/PortfolioLayout";
import Admin from "./pages/Admin";
import AdminProjects from "./pages/AdminProjects";
import AdminExperience from "./pages/AdminExperience";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import AdminWriting from "./pages/AdminWriting";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ResearchPage = lazy(() => import("./pages/ResearchPage"));
const WritingPage = lazy(() => import("./pages/WritingPage"));
const EducationPage = lazy(() => import("./pages/EducationPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#06131a] px-6 pt-32 text-center text-slate-300">
            Loading page…
          </div>
        }
      >
        <Routes>
          <Route element={<PortfolioLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="research" element={<ResearchPage />} />
            <Route path="writing" element={<WritingPage />} />
            <Route path="education" element={<EducationPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>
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
          <Route
            path="/oj-26-adm/writing"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminWriting />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
