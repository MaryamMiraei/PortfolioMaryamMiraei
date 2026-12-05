"use client";
import TitleSection from "../common/TitleSection";
import Card from "../common/Card";
import { ExternalLink } from "lucide-react";
import { GrGithub } from "react-icons/gr";
import ImageSlider from "../common/ImageSlider";
import MotionButton from "../common/MotionButton";
import { TitleDescription } from "../common/TitleDescription";
import { Trans, useTranslation } from "react-i18next";
import i18n from "@/i18n";

const Projects = () => {
  const { t } = useTranslation();
  interface IProjectsItems {
    id: string;
    imgs: string[];
    title: string;
    description: string;
    technologies: string[];
    liveDemoLink: string;
    gitHubLink: string;
  }

  const projectsItems: IProjectsItems[] = [
    {
      id: crypto.randomUUID(),
      imgs: ["/QEM1.png", "/QEM2.png", "/QEM3.png", "/QEM4.png", "/QEM5.png"],
      title: t("projects.ems.title"),
      description: t("projects.ems.description"),
      technologies: t("projects.ems.technologies", {
        returnObjects: true,
      }) as string[],
      liveDemoLink:
        "https://quick-esm-employee-management-system.m-miraei94.workers.dev/",
      gitHubLink:
        "https://github.com/MaryamMiraei/Full-Stack-Employee-Management-System",
    },
    {
      id: crypto.randomUUID(),
      imgs: ["/GD (3).png", "/GD (4).png", "/GD (1).png", "GD (2).png"],
      title: t("projects.groceryDelivery.title"),
      description: t("projects.groceryDelivery.description"),
      technologies: t("projects.groceryDelivery.technologies", {
        returnObjects: true,
      }) as string[],
      liveDemoLink: "https://grocery-delivery.m-miraei94.workers.dev/",
      gitHubLink: "https://github.com/MaryamMiraei/grocery-delivery",
    },
    {
      id: crypto.randomUUID(),
      imgs: ["/QR2.png", "/QR3.png"],
      title: t("projects.quickResume.title"),
      description: t("projects.quickResume.description"),
      technologies: t("projects.quickResume.technologies", {
        returnObjects: true,
      }) as string[],
      liveDemoLink: "https://quick-resume.m-miraei94.workers.dev/",
      gitHubLink: "https://github.com/MaryamMiraei/quick-resume",
    },
  ];
  return (
    <div>
      <TitleSection title={t("projects.main-title")} description={""} />
      <div
        className="pb-10 animate-bounce  [animation-duration:3s] "
        dir={i18n.language === "fa" ? "rtl" : "ltr"}
      >
        <p>
          <Trans
            i18nKey="projects.main-description"
            components={{
              vpn: <span className="font-bold text-red-600 underline" />,
            }}
          />
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-5 mb-8">
        {projectsItems.map((item) => (
          <Card
            key={item.id}
            className="hover:-translate-y-2 overflow-hidden flex flex-col justify-between"
          >
            <ImageSlider images={item.imgs} title={item.title} />
            <TitleDescription
              title={item.title}
              description={item.description}
              className="p-4"
            />
            <div className="px-4 pb-6 flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1 rounded-full border border-border-first text-text-third"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="px-4 pt-0 pb-6 flex flex-wrap  gap-4 ">
              {item.liveDemoLink && (
                <div className="flex items-center gap-2 cursor-pointer transition-colors duration-300 hover:text-text-fourth">
                  <ExternalLink size={20} />
                  <a href={item.liveDemoLink} target="_blank">
                    Live Demo
                  </a>
                </div>
              )}
              {item.gitHubLink && (
                <div className="flex items-center gap-2 cursor-pointer transition-colors duration-300 hover:text-text-fourth">
                  <GrGithub size={20} />
                  <a href={item.gitHubLink} target="_blank">
                    GitHub
                  </a>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
      <MotionButton
        title="View More Projects"
        link="https://github.com/MaryamMiraei"
        icon={<GrGithub size={20} />}
      />
    </div>
  );
};

export default Projects;
