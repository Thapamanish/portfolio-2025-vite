import ExperienceCard from "./ExperienceCard.jsx";

// use your local assets if you saved them; urls below are placeholders
import targetLogo from "../../assets/icons/tech/target-logo.svg";
import cognizantLogo from "../../assets/icons/tech/cognizant-logo.svg";
import softmantissaLogo from "../../assets/icons/tech/softmantissa-logo.svg";

// const targetLogo = "https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg";
// const cognizantLogo = "https://upload.wikimedia.org/wikipedia/commons/0/0d/Cognizant_logo_2022.svg";
// const softmantissaLogo = "https://dummyimage.com/600x300/eeeeee/222222&text=Softmantissa"; // replace with your file

export default function Experience() {
    return (
        <section id="experience" className="sm:px-16 px-6">
            <h2>Experience</h2>
            <div className="mt-4 space-y-4 sm:space-y-6">

                <ExperienceCard
                    logo={targetLogo}
                    company="Target"
                    role="Software Engineer"
                    period="Aug 2022 – Jun 2025"
                    location="Bangalore, IN"
                    bullets={[
                        "Redesigned checkout microservices with Kotlin, Micronaut, Cassandra, and Postgres, reducing latency ~20% at peak and improving reliability.",
                        "Improved inventory workflows and CI/CD pipelines, reducing errors ~15% and accelerating releases ~30%.",
                        "Built a React “Go-To” portal for new hires, adopted org-wide for onboarding.",
                        "Created a 4-Wall Testing Tool (React + Micronaut) that blocked critical checkout bugs pre-prod.",
                        "Won hackathons with a Slack bot (RAG, LangChain, OpenAI, Slack API, Confluence).",
                        "Migrated services to Docker/Kubernetes with Grafana monitoring for uptime and scale."
                    ]}
                />

                <ExperienceCard
                    logo={targetLogo}
                    company="Target"
                    role="Software Engineer Intern"
                    period="Mar 2022 – Aug 2022"
                    location="Bangalore, IN"
                    bullets={[
                        "Produced architecture diagrams for carts & checkout to streamline onboarding.",
                        "Engineered graceful shutdown for checkout services to avoid customer impact.",
                        "Designed automated tests that increased regression coverage and reliability."
                    ]}
                />

                <ExperienceCard
                    logo={cognizantLogo}
                    company="Cognizant"
                    role="Programmer Analyst Trainee"
                    period="Jan 2022 – Mar 2022"
                    location="Bangalore, IN"
                    bullets={[
                        "Built a cloud-based student reporting system using Python & Informatica, improving reporting accuracy.",
                        "Contributed to data modeling/warehousing and ETL workflows for faster data access."
                    ]}
                />

                <ExperienceCard
                    logo={softmantissaLogo}
                    company="Softmantissa"
                    role="Web Development Intern"
                    period="Oct 2021 – Dec 2021"
                    location="Bangalore, IN"
                    bullets={[
                        "Developed full-stack apps with React, JavaScript, and Firebase.",
                        "Designed responsive UIs and streamlined backend integration for cross-device UX."
                    ]}
                />

            </div>
        </section>
    );
}