import React from "react";
import { Sora } from "next/font/google";
import { FaArrowRight } from "react-icons/fa6";
import { AnimatedTooltip } from "../ui/animated-tooltip";
import Link from "next/link";
import js from "@/public/javascript-programming-language-icon.svg";
import { Heading } from "./Heading";
import react from "@/public/react-js-icon.svg";
import css from "@/public/css-icon.svg";
import html from "@/public/html-icon.svg";
import nextjs from "@/public/nextjs-icon.svg";
import tailwind from "@/public/tailwind-css-icon.svg";
import { MdArrowOutward } from "react-icons/md";
import SocialLinks from "./SocialLinks";

// Define types for project data
interface Tech {
  id: number;
  name: string;
  image: string;
}

interface Project {
  id: number;
  bgColor: string;
  title: string;
  subTitle: string;
  tech: Tech[];
  link: string;
}

const sora_font = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const projectData: Project[] = [
  {
    id: 1,
    bgColor: "bg-gradient-to-br from-emerald-400 to-emerald-300",
    title: "InvoHydra",
    subTitle: "GST Billing Software (500+ businesses, 10,000+ invoices)",
    tech: [
      { id: 1, name: "React.js", image: react },
      { id: 2, name: "Next.js", image: nextjs },
      { id: 3, name: "Tailwind", image: tailwind },
      { id: 4, name: "REST API", image: js },
    ],
    link: "https://invohydra.com/",
  },
  {
    id: 2,
    bgColor: "bg-gradient-to-br from-purple-400 to-purple-300",
    title: "We Care Hospitals",
    subTitle: "Healthcare Platform with appointment booking",
    tech: [
      { id: 1, name: "React.js", image: react },
      { id: 2, name: "Next.js", image: nextjs },
      { id: 3, name: "REST API", image: js },
      { id: 4, name: "Tailwind", image: tailwind },
    ],
    link: "https://hospital-management-website-nine.vercel.app/",
  },
  {
    id: 3,
    bgColor: "bg-gradient-to-br from-sky-400 to-sky-300",
    title: "Community Website",
    subTitle: "Demo community platform",
    tech: [
      { id: 1, name: "JavaScript", image: js },
      { id: 2, name: "CSS", image: css },
      { id: 3, name: "HTML", image: html },
    ],
    link: "https://github.com/upendargundala/ETA",
  },
  
];

const Projects: React.FC = () => {
  return (
    <>
      <div className="flex items-center justify-center">
        <Heading heading={"My projects"} />
      </div>
      
      <div className="flex items-center justify-between w-full px-[9%] pb-2">
        <p className={`capitalize md:text-2xl text-lg ${sora_font.className}`}>
          Explore
        </p>
        <Link href="https://github.com/upendargundala" target="_blank">
          <p className={`capitalize md:text-2xl text-lg flex items-center gap-1 ${sora_font.className}`}>
            <MdArrowOutward className="text-shade" />
            View all
          </p>
        </Link>
      </div>
      
      <div className={`${sora_font.className} grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 place-items-center gap-6 px-[8%] pb-10`}>
        {projectData.map((project) => (
          <div
            key={project.id}
            className={`p-8 aspect-square rounded-3xl ${project.bgColor} hover:scale-[1.02] transition-transform duration-300 w-full`}
          >
            <div className="flex flex-col gap-4 h-full justify-between">
              <div>
                <p className="uppercase text-sm text-black/60 font-semibold">
                  Project {String(project.id).padStart(2, '0')}
                </p>
                <h2 className="text-2xl font-bold text-black mt-2">
                  {project.title}
                </h2>
                <p className="capitalize text-sm text-black/70 mt-1">
                  {project.subTitle}
                </p>
              </div>
              
              <div>
                <div className="h-[2px] my-4 bg-black/10 w-full"></div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-2">
                    <p className="uppercase text-xs font-semibold text-black/60">
                      Tech stack
                    </p>
                    <div className="flex flex-row items-center">
                      <AnimatedTooltip items={project.tech} />
                    </div>
                  </div>
                  <Link href={project.link} target="_blank">
                    <div className="p-3 bg-black rounded-lg hover:bg-black/80 transition-colors">
                      <FaArrowRight className="text-white" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-8">
        <SocialLinks />
      </div>
    </>
  );
};

export default Projects;