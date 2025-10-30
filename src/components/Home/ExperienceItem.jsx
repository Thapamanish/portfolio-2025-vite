// src/components/Experience.jsx
import ExperienceCard from "./ExperienceCard.jsx";

// If you already saved local logo files, import those instead of the URLs below.
// import targetLogo from "../assets/logos/target-logo.svg";
// import cognizantLogo from "../assets/logos/cognizant-logo.svg";
// import softmantissaLogo from "../assets/logos/softmantissa-logo.png";

const targetLogo =
    "https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg";
const cognizantLogo =
    "https://upload.wikimedia.org/wikipedia/commons/0/0d/Cognizant_logo_2022.svg";
const softmantissaLogo =
    "https://dummyimage.com/600x300/eeeeee/222222&text=Softmantissa"; // replace with your asset

export default function Experience() {
    return (
        <section id="experience" className="sm:px-16 px-6">
            <h2>Experience</h2>

            <div className="mt-4 space-y-4 sm:space-y-6">
                {/* Target — Software Engineer */}
                <ExperienceCard
                    logo={targetLogo}
                    company="Target"
                    role="Software Engineer"
                    period="Aug 2022 – Jun 2025"
                    location="Bangalore, IN"
                    bullets={[
                        "Redesigned checkout microservices with Kotlin, Micronaut, Cassandra, and Postgres, reducing latency ~20% at peak and improving reliability.",
                        "Improved inventory workflows and CI/CD pipelines, reducing errors ~15% and accelerating releases ~30%.",
                        'Built a React "Go-To" portal for new hires, adopted org-wide for onboarding and knowledge sharing.',
                        "Created a 4-Wall Testing Tool (React + Micronaut) that blocked critical checkout bugs before production.",
                        "Won hackathons with a Slack bot (RAG, LangChain, OpenAI API, Slack API, Confluence) to summarize chats and answer org queries.",
                        "Migrated services to Docker/Kubernetes with Grafana monitoring, improving uptime and scalability.",
                    ]}
                />

                {/* Target — Software Engineer Intern */}
                <ExperienceCard
                    logo={targetLogo}
                    company="Target"
                    role="Software Engineer Intern"
                    period="Mar 2022 – Aug 2022"
                    location="Bangalore, IN"
                    bullets={[
                        "Produced architecture diagrams for carts & checkout services to streamline onboarding and documentation.",
                        "Engineered graceful shutdown mechanisms for checkout services to ensure zero customer disruption.",
                        "Designed and executed automated test cases that increased regression coverage and code reliability.",
                    ]}
                />

                {/* Cognizant — Programmer Analyst Trainee */}
                <ExperienceCard
                    logo={cognizantLogo}
                    company="Cognizant"
                    role="Programmer Analyst Trainee"
                    period="Jan 2022 – Mar 2022"
                    location="Bangalore, IN"
                    bullets={[
                        "Built a cloud-based student reporting system using Python & Informatica, improving reporting accuracy and enabling faster decisions.",
                        "Collaborated on data modeling and warehousing initiatives, enhancing ETL workflows and speeding up access to enterprise data.",
                    ]}
                />

                {/* Softmantissa — Web Development Intern */}
                <ExperienceCard
                    logo={softmantissaLogo}
                    company="Softmantissa"
                    role="Web Development Intern"
                    period="Oct 2021 – Dec 2021"
                    location="Bangalore, IN"
                    bullets={[
                        "Developed full-stack web apps with React, JavaScript, and Firebase, delivering scalable client-facing solutions.",
                        "Designed responsive UIs and streamlined backend integration to improve cross-device user experience.",
                    ]}
                />
            </div>
        </section>
    );
}