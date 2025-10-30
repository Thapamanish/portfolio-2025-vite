import TechItem from '../TechItem.jsx';

export default function Skills() {
    return (
        <section id="knowledge" className='sm:px-16 px-6 '>
            <h2>Skills</h2>
            <div id="skills-container" className='px-2 flex flex-wrap gap-3 py-3 justify-center'>

                {/* Core Languages */}
                <TechItem name="Kotlin" image="https://icon.icepanel.io/Technology/svg/Kotlin.svg" />
                <TechItem name="Java" image="https://icon.icepanel.io/Technology/svg/Java.svg" />
                <TechItem name="Python" image="https://icon.icepanel.io/Technology/svg/Python.svg" />
                <TechItem name="JavaScript" image="https://icon.icepanel.io/Technology/svg/JavaScript.svg" />

                {/* Frontend */}
                <TechItem name="React" image="https://icon.icepanel.io/Technology/svg/React.svg" />
                <TechItem name="HTML5" image="https://icon.icepanel.io/Technology/svg/HTML5.svg" />
                <TechItem name="CSS3" image="https://icon.icepanel.io/Technology/svg/CSS3.svg" />
                <TechItem name="Figma" image="https://icon.icepanel.io/Technology/svg/Figma.svg" />

                {/* Backend & Cloud */}
                <TechItem name="Spring Boot" image="https://icon.icepanel.io/Technology/svg/Spring.svg" />
                <TechItem name="Micronaut" image="https://objectcomputing.com/files/2616/2275/4406/micronaut_stacked_black.svg" />
                <TechItem name="REST APIs" image="https://icon.icepanel.io/Technology/svg/Swagger.svg" />
                <TechItem name="Docker" image="https://icon.icepanel.io/Technology/svg/Docker.svg" />
                <TechItem name="Kubernetes" image="https://icon.icepanel.io/Technology/svg/Kubernetes.svg" />
                <TechItem name="Linux" image="https://icon.icepanel.io/Technology/svg/Linux.svg" />
                <TechItem name="AWS" image="https://icon.icepanel.io/Technology/png-shadow-512/AWS.png" />

                {/* Databases & Messaging */}
                <TechItem name="Postgres" image="https://icon.icepanel.io/Technology/svg/PostgresSQL.svg" />
                <TechItem name="Cassandra" image="https://icon.icepanel.io/Technology/png-shadow-512/Apache-Cassandra.png" />
                <TechItem name="Kafka" image="https://icon.icepanel.io/Technology/png-shadow-512/Apache-Kafka.png" />
                <TechItem name="Redis" image="https://icon.icepanel.io/Technology/svg/Redis.svg" />

                {/* Tools */}
                <TechItem name="Git" image="https://icon.icepanel.io/Technology/png-shadow-512/Git.png" />
                <TechItem name="WordPress" image="https://icon.icepanel.io/Technology/png-shadow-512/WordPress.png" />
                <TechItem name="Postman" image="https://icon.icepanel.io/Technology/svg/Postman.svg" />
                <TechItem name="Grafana" image="https://icon.icepanel.io/Technology/svg/Grafana.svg" />
                <TechItem name="Elastic Search" image="https://icon.icepanel.io/Technology/png-shadow-512/Elastic-Search.png" />
                <TechItem name="Logstash" image="https://icon.icepanel.io/Technology/svg/Logstash.svg" />
                <TechItem name="Kibana" image="https://icon.icepanel.io/Technology/svg/Kibana.svg" />
                <TechItem name="Jira" image="https://icon.icepanel.io/Technology/svg/Jira.svg" />
                <TechItem name="Confluence" image="https://icon.icepanel.io/Technology/svg/Confluence.svg" />

                {/* Scientific / ML */}
                <TechItem name="NumPy" image="https://icon.icepanel.io/Technology/svg/NumPy.svg" />
                <TechItem name="Pandas" image="https://icon.icepanel.io/Technology/svg/Pandas.svg" />
                <TechItem name="Scikit-learn" image="https://icon.icepanel.io/Technology/svg/scikit-learn.svg" />
                <TechItem name="Matplotlib" image="https://icon.icepanel.io/Technology/svg/Matplotlib.svg" />

            </div>
        </section>
    );
}