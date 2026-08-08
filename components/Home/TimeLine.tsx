import Image from "next/image";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import Link from "next/link";
import { FaStar, FaBriefcase, FaGraduationCap, FaCode, FaSchool } from "react-icons/fa";
import { MdWork, MdSchool, MdLocationOn, MdCalendarToday } from "react-icons/md";

export function TimelineDemo() {
  const data = [
    {
      title: "Nov 2025 - Present",
      content: (
        <div className="flex flex-col items-start justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-shade/10 rounded-lg">
              <FaBriefcase className="text-shade text-xl" />
            </div>
            <p className="text-black dark:text-white text-2xl font-normal">
              Frontend Developer at{" "}
              <Link 
                href="https://www.lupira.in" 
                target="_blank"
                className="text-shade hover:underline font-semibold"
              >
                Lupira (Remote)
              </Link>
            </p>
          </div>
          
          <div className="ml-2 space-y-4">
            <p className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed">
              Building and maintaining production-grade frontend applications including:
            </p>
            
            <ul className="space-y-2 text-neutral-600 dark:text-neutral-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-shade mt-1">▹</span>
                <span><strong className="text-shade">InvoHydra</strong> - GST billing platform serving 500+ businesses with 10,000+ invoices processed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shade mt-1">▹</span>
                <span><strong className="text-shade">HRMS</strong> - Human Resource Management System</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shade mt-1">▹</span>
                <span><strong className="text-shade">Travel Agency</strong> - Responsive booking platforms</span>
              </li>
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="bg-shade/5 dark:bg-shade/10 rounded-lg p-3 border border-shade/10">
                <p className="text-xs text-shade font-semibold uppercase tracking-wider">Key Achievements</p>
                <ul className="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                  <li>• Reduced page load times by 30%</li>
                  <li>• Built reusable component libraries</li>
                  <li>• Implemented Agile methodologies</li>
                </ul>
              </div>
              <div className="bg-shade/5 dark:bg-shade/10 rounded-lg p-3 border border-shade/10">
                <p className="text-xs text-shade font-semibold uppercase tracking-wider">Tech Stack</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {["React.js", "Next.js", "TailwindCSS", "REST API"].map((tech) => (
                    <span key={tech} className="px-2 py-0.5 bg-shade/10 rounded-full text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Jun 2025 - Sep 2025",
      content: (
        <div className="flex flex-col items-start justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-shade/10 rounded-lg">
              <FaBriefcase className="text-shade text-xl" />
            </div>
            <p className="text-black dark:text-white text-2xl font-normal">
              Frontend Developer Intern at{" "}
              <span className="text-shade font-semibold">Solvency Inc</span>
            </p>
          </div>
          
          <div className="ml-2 space-y-4">
            <p className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed">
              Developed responsive healthcare platform components with focus on scalability and accessibility.
            </p>
            
            <ul className="space-y-2 text-neutral-600 dark:text-neutral-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-shade mt-1">▹</span>
                <span>Built reusable component libraries following modern development patterns</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shade mt-1">▹</span>
                <span>Integrated RESTful APIs and managed state using React Hooks and Context API</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shade mt-1">▹</span>
                <span>Participated in daily stand-ups and sprint planning sessions</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-1 mt-2">
              {["React.js", "Next.js", "REST API", "React Hooks", "Context API"].map((tech) => (
                <span key={tech} className="px-2 py-0.5 bg-shade/10 rounded-full text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2020 - 2024",
      content: (
        <div className="flex flex-col items-start justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-shade/10 rounded-lg">
              <FaGraduationCap className="text-shade text-xl" />
            </div>
            <p className="text-black dark:text-white text-2xl font-normal">
              Bachelor of Technology in{" "}
              <span className="text-shade font-semibold">ECE</span>
            </p>
          </div>
          
          <div className="ml-2 space-y-4">
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <MdLocationOn className="text-shade" />
              <span>Malla Reddy Engineering College, Hyderabad</span>
            </div>
            
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <MdCalendarToday className="text-shade" />
              <span>2020 - 2024</span>
            </div>
            
            <div className="bg-shade/5 dark:bg-shade/10 rounded-lg p-4 border border-shade/10">
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                <span className="font-semibold text-shade">CGPA: 7.5/10.0</span> — 
                Built a strong foundation in electronics and communication engineering, 
                developing analytical and problem-solving skills that bridge the gap 
                between technical knowledge and creative front-end development.
              </p>
            </div>

            {/* Key Subjects */}
            <div className="mt-2">
              <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-2">
                Key Subjects
              </p>
              <div className="flex flex-wrap gap-1">
                {["Digital Electronics", "Communication Systems", "Signal Processing", "Microprocessors", "Embedded Systems"].map((subject) => (
                  <span key={subject} className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full text-xs text-neutral-600 dark:text-neutral-400">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2018 - 2020",
      content: (
        <div className="flex flex-col items-start justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-shade/10 rounded-lg">
              <MdSchool className="text-shade text-xl" />
            </div>
            <p className="text-black dark:text-white text-2xl font-normal">
              Intermediate Education in <span className="text-shade font-semibold">M.P.C</span>
            </p>
          </div>
          
          <div className="ml-2 space-y-4">
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <MdLocationOn className="text-shade" />
              <span>Resonance Junior College ,Khammam, Telangana</span>
            </div>
            
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <MdCalendarToday className="text-shade" />
              <span>2018 - 2020</span>
            </div>
            
            <div className="bg-shade/5 dark:bg-shade/10 rounded-lg p-4 border border-shade/10">
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                <span className="font-semibold text-shade">Percentage: 68%</span> — 
                Completed intermediate education with a focus on Mathematics, Physics, 
                and Chemistry, building a strong analytical foundation.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "< 2018",
      content: (
        <div className="flex flex-col items-start justify-start">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-shade/10 rounded-lg">
              <FaSchool className="text-shade text-xl" />
            </div>
            <p className="text-black dark:text-white text-2xl font-normal">
              Schooling & Early Education
            </p>
          </div>
          
          <div className="ml-2 space-y-4">
            <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
              <MdLocationOn className="text-shade" />
              <span>New Era High School</span>
            </div>
            
            <div className="bg-shade/5 dark:bg-shade/10 rounded-lg p-4 border border-shade/10">
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                <span className="font-semibold text-shade">CGPA: 6.7/10.0</span> — 
                Completed secondary education with a strong foundation in core subjects.
              </p>
            </div>

           
            
            
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full">
      <Timeline data={data} />
    </div>
  );
}