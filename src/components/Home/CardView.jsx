import StaticCartoon from '../../assets/StaticCartoon.jsx';
import ContentTag from '../ContentTag.jsx';
import QRcode from '../../assets/icons/contact/QRcode.jsx'
import VisitIcon from '../../assets/icons/contact/Visit.jsx'
import { motion } from 'framer-motion';

import { useEffect } from 'react';

export default function CardView({ theme, setCardViewVisible }) {

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        window.scrollTo(200, 120);

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    return (
        <motion.div
            initial={{opacity:0, x: -165}}
            whileInView={{opacity:1, x: 0}}
            transition={{duration: 0.5, delay:0.25}}
            viewport={{amount:'some', once: 'true'}}
            className="w-full h-[100vh] py-8 px-8 flex items-center"
        >
            <div className="relative w-full h-min flex flex-wrap py-8 px-8 items-center sm:justify-around justify-center border-[#2F2F2F] border-4">
                <div className="w-[200px]">
                    <StaticCartoon theme={theme}></StaticCartoon>
                </div>

                <div className="flex justify-around flex-wrap gap-4">
                    <div className="space-y-1">
                        <h2 className="max-sm:text-center">Manish Thapa</h2>
                        <p className="max-sm:text-center">Software Engineer / Full Stack Developer</p>
                        <h3 className="font-bold text-lg">Technologies: </h3>
                        <div className="flex gap-1 flex-wrap w-64">
                            <ContentTag text={"Python"} />
                            <ContentTag text={"Java"} />
                            <ContentTag text={"Kotlin"} />
                            <ContentTag text={"React"} />
                            <ContentTag text={"Spring Boot"} />
                            <ContentTag text={"Micronaut"} />
                            <ContentTag text={"Node.js"} />
                            <ContentTag text={"Docker"} />
                            <ContentTag text={"AWS"} />
                            <ContentTag text={"Postgres"} />
                            <ContentTag text={"Cassandra"} />
                            <ContentTag text={"Kafka"} />
                        </div>
                    </div>
                    <div className="w-[150px]">
                        <QRcode></QRcode>
                    </div>
                </div>
                <div className='absolute bottom-0 right-1'>
                    <VisitIcon action={() => setCardViewVisible(false)} theme={theme}></VisitIcon>
                </div>
            </div>
        </motion.div>
    );
}