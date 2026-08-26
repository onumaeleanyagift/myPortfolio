import { useEffect, useState } from "react";
import { SquareArrowOutUpRight, Code } from "lucide-react";
import { getProjects } from "../services/projects";

const ProjectSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const projectsPerPage = 2;

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to load projects:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const currentProjects = projects.slice(
    currentPage * projectsPerPage,
    currentPage * projectsPerPage + projectsPerPage,
  );

  return (
    <div id="project" className="bg-[#161616] py-20">
      <div className="container mx-auto px-4">
        <div className="pb-12">
          <h2 className="font-bold text-4xl mb-2">My Projects</h2>

          <div className="w-20 h-1 bg-[#2DD4BF] mx-auto mb-3"></div>

          <span className="font-semibold text-lg">
            A selection of my recent work. Each project reflects my commitment
            to clean code and <br className="hidden" />
            engaging user experiences.
          </span>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading projects...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 text-left md:grid-cols-2 lg:grid-cols-2">
              {currentProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-[#1A1A1A] rounded-xl transition duration-300 transform hover:-translate-y-2 hover:shadow-[#2DD4BF]/20 shadow-lg"
                >
                  <div className="p-5">
                    <h2 className="text-xl font-semibold mb-2">
                      {project.title}

                      {project.status && (
                        <span className="text-red-500 italic">
                          {" "}
                          - {project.status}
                        </span>
                      )}
                    </h2>

                    <p className="text-gray-400">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 px-5 font-medium">
                    {project.technologies?.map((technology) => (
                      <span
                        key={technology}
                        className="bg-[#252525] text-sm rounded-full px-3 py-1 text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="flex px-5 py-5 gap-4 font-medium text-[#2DD4BF]">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2DD4BF]"
                      >
                        <span className="inline-flex gap-1 items-center cursor-pointer hover:text-[#5FE3D2]">
                          <Code className="w-5 h-5" />
                          Code
                        </span>
                      </a>
                    )}

                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2DD4BF]"
                      >
                        <span className="inline-flex gap-1 items-center cursor-pointer hover:text-[#5FE3D2]">
                          <SquareArrowOutUpRight className="w-4 h-4" />
                          Live Demo
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    aria-label={`Go to project page ${index + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition ${
                      currentPage === index
                        ? "bg-[#2DD4BF]"
                        : "bg-gray-600 hover:bg-gray-400"
                    }`}
                  ></button>
                ))}
              </div>
            )}
          </>
        )}

        <div className="mt-14">
          <a
            href="https://github.com/onumaeleanyagift?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="inline-flex bg-[#161616] text-[#2DD4BF] text-sm md:text-lg border-[#2DD4BF] border-2 gap-1 hover:bg-[#2DD4BF] hover:border-[#2DD4BF] hover:text-[#000]">
              See More on GitHub
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
