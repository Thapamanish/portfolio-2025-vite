import { motion } from "framer-motion";

export default function ExperienceCard({
                                           logo,
                                           company,
                                           role,
                                           period,
                                           location,
                                           bullets = [],
                                       }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.25 }}
            className="sketch-border bg-platinum/60 dark:bg-jet/60 p-4 sm:p-5 md:p-6"
        >
            <div className="flex flex-col md:flex-row md:items-start gap-4 sm:gap-5">

                {/* Logo in a square rounded box */}
                <div className="flex justify-center md:justify-start">
                    <div className="h-20 w-20 sm:h-24 sm:w-24 flex items-center justify-center rounded-lg bg-platinum dark:bg-jet border border-gray-300 dark:border-gray-600">
                       <img
                            src={logo}
                            alt={`${company} logo`}
                            className="max-h-[70%] max-w-[70%] object-contain"
                            loading="lazy"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 dark:text-platinum">
                    {/* Heading block */}
                    <div className="flex flex-col md:flex-row md:items-baseline md:justify-between text-center md:text-left gap-2">
                        <h3 className="text-xl sm:text-2xl font-semibold">{role}</h3>
                        <p className="text-sm sm:text-base opacity-70">
                            {period}
                            <span className="hidden md:inline"> • </span>
                            <span className="block md:inline">{location}</span>
                        </p>
                    </div>

                    <p className="mt-0.5 text-base sm:text-lg font-medium opacity-80 text-center md:text-left">
                        {company}
                    </p>

                    {bullets.length > 0 && (
                        <ul className="mt-3 list-disc pl-5 space-y-1 text-sm sm:text-base leading-relaxed opacity-90 text-left">
                            {bullets.map((b, i) => <li key={i}>{b}</li>)}
                        </ul>
                    )}
                </div>
            </div>
        </motion.article>
    );
}