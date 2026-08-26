import { useEffect, useState } from "react";
import { getExperience } from "../services/experience";

const ExperienceSection = () => {
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadExperience = async () => {
      try {
        const data = await getExperience();
        setExperience(data);
      } catch (error) {
        console.error("Failed to load experience:", error);
      } finally {
        setLoading(false);
      }
    };

    loadExperience();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Present";

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div id="experience" className="bg-[#121212] py-20">
      <div className="container mx-auto px-4">
        <div className="pb-12">
          <h2 className="font-bold text-4xl mb-2">Experience</h2>

          <div className="w-20 h-1 bg-[#2DD4BF] mx-auto"></div>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading experience...</p>
        ) : (
          <div className="flex flex-col lg:flex-row md:flex-row gap-12 text-justify">
            {experience.map((item) => (
              <div key={item.id} className="lg:w-1/2 md:w-1/2">
                <h2 className="text-2xl text-[#2DD4BF] font-semibold">
                  {item.role}
                </h2>

                <p className="pb-4">
                  <span className="font-bold">
                    {item.company}, {item.location}
                  </span>{" "}
                  - {formatDate(item.start_date)} - {formatDate(item.end_date)}
                </p>

                <div className="text-justify pb-8 font-medium">
                  {item.description?.map((point, index) => (
                    <p key={index} className="mb-2">
                      - {point}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceSection;
