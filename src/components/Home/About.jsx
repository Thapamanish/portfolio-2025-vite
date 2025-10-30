import { motion } from "framer-motion";
import CustomToolTip from "../CustomToolTip";

export default function Introduction() {
    function saveToClipboard(e) {
        let contact = e.target.innerHTML;

        navigator.clipboard.writeText(contact)
            .then(() => {
                return true;
            })
            .catch((err) => console.log('err:', err));
    }
    return (
        <motion.section
            initial={{ opacity: 0, y: 75 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ amount: 'some', once: 'true' }}
            className='sm:px-16 px-6'
            id="about">
            <h2>About</h2>
            <div className="px-2">
                <p className='sm:text-[1.3em] text-[1.1rem] text-left py-2'>
                    Hey there! I'm <strong>Manish</strong>, a curious soul who gets equally excited about a <strong>well-crafted API</strong> and a good sunset.
                    I believe the best code is like good art—it just <strong>works</strong> and feels right.
                </p>
                <p className='sm:text-[1.3em] text-[1.1rem] text-left py-2'>
                    I'm someone who loves to <strong>sing</strong> (even if my voice disagrees), enjoys <strong>connecting with people</strong>, and is always working on being a better communicator.
                    I rock <strong>glasses</strong> because my eyes decided clarity was optional, and I'm on a mission to become the <strong>best version of myself</strong>—one day at a time.
                </p>
                <p className='sm:text-[1.3em] text-[1.1rem] text-left py-2'>
                    Currently navigating <strong>grad school at SDSU</strong> while sharing what I learn on my blog <strong>Engineer from Nepal</strong>.
                    I build things that (hopefully) make sense, look decent, and don't crash at 3 AM.
                    If the <strong>multiverse breaks open</strong>, I'd probably handle it better than Peter Parker did.
                    Until then, I'm just here trying to write good code, have meaningful conversations, and <strong>stay happy</strong>.
                </p>
                <span className="flex flex-wrap items-center">
          <p className='sm:text-[1.3em] text-[1.1rem] text-left py-2'>
            Send me an<strong> email: </strong></p>
          <CustomToolTip text={'Click to copy'} textAction={'Copied!'} >
            <span className="sm:text-[1.3em] text-[1.1rem] underline pointer" onClick={(e) => saveToClipboard(e)}> thapamanish.grad@gmail.com</span>
          </CustomToolTip>
        </span>
            </div>
        </motion.section>
    )
}