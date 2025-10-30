
import Navbar from '../components/Navbar.jsx'
import Introduction from '../components/Home/Introduction.jsx'
import About from '..//components/Home/About.jsx'
import Skills from '../components/Home/Skills.jsx'
import Projects from '../components/Home/Projects.jsx'
import Footer from '../components/Footer.jsx'
import { useEffect } from 'react'
import Experience from "../components/Home/Experience.jsx";

export default function Home({theme, setTheme}) {
  
    useEffect(() => {
      console.log('%c──────▄▀▄─────▄▀▄\n─────▄█░░▀▀▀▀▀░░█▄\n─▄▄──█░░░░░░░░░░░█──▄▄\n█▄▄█─█░░▀░░┬░░▀░░█─█▄▄█', 'font-size:2rem')
      console.log('%cwhat are u doing here? ( ͠° ͟ʖ ͡°) ', 'background: #722F37; font-size: 1.5rem')
    }, [])

    return (
        <div id='at' className={`${theme ?? 'dark'}`}>
          <div className='max-sm:w-screen flex justify-center bg-platinum dark:bg-jet'>
            <div className=' dark:text-platinum max-w-[1240px] max-sm:w-[100%] space-y-8 text-jet'>
              <Navbar setTheme={setTheme} theme={theme} />
              <Introduction theme={theme} />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Footer />
            </div>
          </div>
        </div>
      )
}