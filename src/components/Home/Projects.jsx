import ProjectItem from './ProjectItem.jsx'
import Button from '../../components/Button.jsx'

// Online placeholder images (royalty-free, you can replace with your own later)
const cachingProxyImg = "https://cdn.prod.website-files.com/5efc3ccdb72aaa7480ec8179/673c424e80c7c5d69768bbf4_6156357a8c70aa71571e8614_forward-proxy-flow.png"
const cachingProxyImg2 = "https://images.squarespace-cdn.com/content/v1/540f5515e4b06c4e8629c108/153c8fe3-b434-4a32-83a8-20002d49f7ed/Proxy+Server+Diagram.jpg"

const chatAppImg = "https://blog.happyfox.com/wp-content/uploads/2019/05/in-app-chat-blog-cover-image.png"
const chatAppImg2 = "https://uploads-ssl.webflow.com/5f3c19f18169b62a0d0bf387/60c71c3954432fbe506a7f33_HqRKNP5w5kp_UGXvf7m3vaLwlD_lBIrCLCEtTWSOFJACYESwfG3ZSVkqBHA6QcPhzWuA6hCvXONhF_aKrLYUn64KkN46p-K8VvCy3baHODFlZtg-gIYqWnbepzY4asbJEWFzgnBT.jpeg"

export default function Projects({ title, text, githubURL }) {
    return (
        <>
            <section id="projects" className='sm:px-16 px-6'>
                <h2>Projects</h2>
                <div className='flex flex-wrap gap-12 py-3 px-2 justify-center'>

                    <ProjectItem
                        title={"Caching Proxy Server"}
                        text="A Spring Boot CLI proxy server that forwards client requests to an origin and caches responses using ConcurrentHashMap. Supports configurable options like custom port, origin URL, and cache clearing. Reduced redundant origin calls and improved performance with cache HIT/MISS tracking."
                        githubURL={'https://github.com/thapamanish/caching-proxy-server'}
                        websiteURL={'https://github.com/thapamanish/caching-proxy-server'}
                        initialImage={cachingProxyImg}
                        images={[cachingProxyImg2]}
                        devProgress={'done'}
                        tags={['java', 'spring-boot', 'cli', 'concurrency', 'networking']}
                    />

                    <ProjectItem
                        title={"Real-Time Chat Application"}
                        text="A full-featured chat platform built using Spring Boot and WebSockets. Enables real-time public/private messaging, rooms, and file sharing, secured with authentication. Includes Dockerized setup for scalability and reliability."
                        githubURL={'https://github.com/thapamanish/realtime-chat-app'}
                        websiteURL={'https://github.com/thapamanish/realtime-chat-app'}
                        initialImage={chatAppImg}
                        images={[chatAppImg2]}
                        devProgress={'done'}
                        tags={['java', 'spring-boot', 'websocket', 'docker', 'realtime']}
                    />

                </div>
            </section>
            <div className='flex justify-center w-[100%] h-16'>
                <Button content={"See more on GitHub"} action={() => window.open('https://github.com/thapamanish')}></Button>
            </div>
        </>
    )
}