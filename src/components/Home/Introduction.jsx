import { useState } from 'react';

import Cartoon from '../../assets/Cartoon.jsx';
import GithubIcon from '../../assets/icons/contact/Github.jsx'
import LinkedinIcon from '../../assets/icons/contact/Linkedin.jsx'
import VisitIcon from '../../assets/icons/contact/Visit.jsx'
import EmailIcon from '../../assets/icons/contact/Email.jsx'
import CustomToolTip from "../CustomToolTip";
import CardView from './CardView.jsx';
import { motion } from 'framer-motion';


export default function Introduction({ theme }) {

    const [isCardViewVisible, setCardViewVisible] = useState(false)

    return (
        <>
            {
                isCardViewVisible ?
                    <CardView theme={theme} setCardViewVisible={setCardViewVisible} />
                    :
                    <div className='flex max-lg:flex-col-reverse items-center justify-around px-16 py-16'>
                        <motion.div
                            initial={{ opacity: 0, x: -165 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            viewport={{ amount: 'some', once: 'true' }}
                            className="dark:text-platinum space-y-1 text-center "
                        >
                            <p>Hi, I’m</p>
                            <h1 className=''>Manish</h1>
                            <p>Computer Science student</p>
                            <CustomToolTip text={<>Shipping <strike>bugs</strike> features!</>}>
                                <p>developer</p>
                            </CustomToolTip>
                            <div className="flex justify-between items-center">
                                <GithubIcon action={() => window.open('https://github.com/thapamanish/')} theme={theme} />
                                <EmailIcon action={() => window.open('mailto:thapamanish.grad@gmail.com')} theme={theme} />
                                <LinkedinIcon action={() => window.open('https://www.linkedin.com/in/iammanish041/')} theme={theme} />
                                <VisitIcon action={() => setCardViewVisible(true)} theme={theme}></VisitIcon>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 165 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.25 }}
                            viewport={{ amount: 'some', once: 'true' }}
                            className='sm:w-[400px] w-[100vw]'
                        >
                            <CustomToolTip text={'oil on canvas. "self-portrait".'}>
                                <Cartoon theme={theme}></Cartoon>
                            </CustomToolTip>
                        </motion.div>
                    </div>
            }
        </>
    )
}