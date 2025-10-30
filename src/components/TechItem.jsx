import { motion } from "framer-motion";

export default function TechItem({ name, image }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -75 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ amount: "some", once: true }}
            className="flex flex-col"
        >
            <div className="sketch-border w-min relative z-20">
                <div className="px-2 py-0.5 flex items-center md:gap-3 group">
                    {/* Fixed-size icon box for consistent sizing */}
                    <div className="h-12 w-12 flex items-center justify-center shrink-0">
                        <img
                            src={image}
                            alt={`${name} icon`}
                            className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                            loading="lazy"
                        />
                    </div>

                    {/* Name (hidden on small screens, as before) */}
                    <div className="group-hover:animate-typing whitespace-nowrap overflow-clip text-clip">
                        <h4 className="text-[1.2rem] hidden md:block">{name}</h4>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}