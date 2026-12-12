import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
// import { GitHubIcon, LinkIcon, BuildIcon } from "@/components/icons"; // Replace with your icons

interface Project {
  name: string;
  description: string;
  image: string; // URL or imported image
  liveUrl: string;
  gitHubLink?: string | null;
  duration: number;
  caseStudyLink: string;
  tackStack: string[];
  features: { title: string }[];
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      name: "Sureline Health",
      description:
        "SurelineHealth.com is a full-featured healthcare management platform built with the MERN stack. It connects patients, doctors, health hubs, and admins through a secure, role-based system. The platform supports online appointment booking, real-time video consultations, prescription management, and promo code rewards, while providing dedicated dashboards for different user roles. With JWT authentication, admin controls, and activity monitoring, SurelineHealth ensures a safe, efficient, and streamlined digital healthcare experience.",
      image: "/project-surelineHealth.png",
      liveUrl: "https://www.surelinehealth.com/",
      gitHubLink: null,
      caseStudyLink: "#",
      duration: 6,
      tackStack: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
        "Easy-peasy",
        "Postman",
      ],
      features: [
        {
          title:
            "JWT-based authentication system with role-based access control",
        },
        { title: "Four user roles: Patient, Doctor, HealthHub, and Admin" },
        {
          title:
            "Patients, healthHubs and doctors can register; doctors must be approved by admin",
        },
        { title: "Dedicated dashboards for Admin and Doctor." },
        {
          title:
            "Patient and HealthHub can manage all activities from profile section.",
        },
        {
          title:
            "Appointment booking by Patient or HealthHub with doctor approval",
        },
        {
          title:
            "Real-time video consultation system based on schedule and slot",
        },
        { title: "Doctors can generate prescriptions after consultation" },
        { title: "Patients and HealthHubs can view prescriptions securely" },
        { title: "Admin & HealthHub can generate promo codes" },
        { title: "Patient gets 10% discount when using promo code." },
        {
          title:
            "HealthHub receives 20% reward if anyone uses their promo code.",
        },
        {
          title:
            "Admin-only forced password reset feature for enhanced control",
        },
        {
          title:
            "Admin can monitor all user and appointment activity in one place",
        },
      ],
    },
    {
      name: "Library Management System",
      description:
        "A complete web application to manage library books, users, reviews, and book issues. Users can explore the list of books, provide reviews, and issue books, while admins have full control over book, user, and review management.",
      image: "/lms.png",
      liveUrl: "#",
      gitHubLink: "#",
      caseStudyLink: "#",
      duration: 8,
      tackStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Swagger"],
      features: [
        { title: "Secure Authentication" },
        { title: "User & Role Management" },
        { title: "Book Management" },
        { title: "Review System" },
        { title: "Book Issue Tracking" },
        { title: "Private Routes" },
      ],
    },
    {
      name: "Employee Management System",
      description:
        "A role-based web application where admins can manage employees and tasks. Employees can log in, view assigned tasks, submit results with files/images, and receive feedback from admins. The system ensures smooth communication and task tracking between admin and employees.",
      image: "/emsPhoto.png",
      liveUrl: "#",
      gitHubLink: "#",
      caseStudyLink: "#",
      duration: 7,
      tackStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Postman"],
      features: [
        { title: "Role-Based Authentication" },
        { title: "Employee Management" },
        { title: "Task Assignment" },
        { title: "Task Submission" },
        { title: "Feedback System" },
        { title: "Employee Dashboard" },
      ],
    },
  ];

  return (
    <div id="projects" className="pt-20 mb-15">
      <h2 className="text-balance text-4xl font-semibold lg:text-5xl flex justify-center">
        Projects
      </h2>
      <div className="container mt-10 mx-auto px-4 py-10 grid xl:gap-10 sm:gap-20 md:gap-2 gap-1 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-white/20 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Image Section */}
            <div
              className="h-72 bg-top bg-cover transition-all duration-[4000ms] hover:bg-bottom"
              style={{ backgroundImage: `url(${project.image})` }}
            ></div>
            <div className="flex justify-evenly items-center mt-4">
              <Link
                href={project.liveUrl}
                target="_blank"
                className="flex items-center gap-2 text-white hover:text-green-400"
              >
                {/* <LinkIcon className="w-6 h-6" />  */}
                Live Link
              </Link>

              {project.gitHubLink ? (
                <Link
                  href={project.gitHubLink}
                  target="_blank"
                  className="flex items-center gap-2 text-white hover:text-blue-400"
                >
                  {/* <GitHubIcon className="w-5 h-5" />  */}
                  Source Code
                </Link>
              ) : (
                <span className="flex items-center gap-2 text-gray-500 cursor-not-allowed">
                  {/* <GitHubIcon className="w-5 h-5" />  */}
                  Source Code
                </span>
              )}
              <Link
                href={project.caseStudyLink}
                target="_blank"
                className="flex items-center gap-2 text-white hover:text-green-400"
              >
                {/* <LinkIcon className="w-6 h-6" />  */}
                Case Study
              </Link>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col gap-4">
              <h2 className="text-xl font-bold text-white">
                {index + 1}. {project.name}
              </h2>

              <p className="text-gray-300">
                {project.description.slice(0, 220)}...{" "}
                <Button variant="link">Read More.</Button>
              </p>

              {/* Tech Stack */}
              <div>
                <div className="flex justify-between gap-2">
                  {/* You can add an icon here if needed */}
                  <span className="font-bold text-white text-lg">
                    Tech Stack
                  </span>
                  <Button>Details</Button>
                </div>

                <div className="flex flex-wrap gap-3 mt-3">
                  {project.tackStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-full text-sm font-medium text-white border border-white/30 bg-white/5 shadow-sm hover:bg-white/15 hover:border-white/60 transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Features */}
              {/* <div>
              <h3 className="font-bold text-white mb-2">Key Features:</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                {project.features.map((feature, i) => (
                  <li key={i}>{feature.title}</li>
                ))}
              </ul>
            </div> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
