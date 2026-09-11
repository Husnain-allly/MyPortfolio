import { Card, CardDescription } from '@/components/ui/card'
import { Tilt } from 'react-tilt'
import { motion } from 'framer-motion'
import { profile } from "@/data/profile";

const textVariant = (delay) => {
    return {
        hidden: {
            y: -50,
            opacity: 0,
        },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                duration: 1.25,
                delay: delay,
            },
        },
    };
};

const fadeIn = (direction, type, delay, duration) => {
    return {
        hidden: {
            x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
            y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
            opacity: 0,
        },
        show: {
            x: 0,
            y: 0,
            opacity: 1,
            transition: {
                type: type,
                delay: delay,
                duration: duration,
                ease: "easeOut",
            },
        },
    };
};

const ServiceCard = ({ index, title, icon }) => {
    return (
        <Tilt className='w-full border-2 border-white rounded-md'>
            <motion.div variants={fadeIn("right", "spring", 0.5 * index, 0.75)} className='w-full green-pink-gradient p-[1px] rounded-[20px]'>
                <Card>
                    <div style={{
                            borderColor: "rgba(255, 255, 255, 0.5)",
                            animation: "glow 2s infinite",
                            boxShadow: "0 0 10px 2px rgba(255, 255, 255, 0.5)",
                        }}
                         className='relative rounded-md py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'>
                        <img src={icon} alt={title} className='w-16 h-16 object-contain z-10'/>
                        <CardDescription className='text-[20px] font-bold text-center z-10'>{title}</CardDescription>
                    </div>
                </Card>
            </motion.div>
        </Tilt>
    );
}

const Overview = () => {
    return (
        <>
            <span className='hash-span'></span>
            <section className='z-0 flex flex-col mb-16 mt-10'>
                <div className="z-0">
                    <motion.div variants={textVariant()}>
                        <p className={"sm:text-[18px] text-[14px] uppercase tracking-wider"}>Introduction</p>
                        <p className={"font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]"}>Overview</p>
                    </motion.div>
                    <motion.p variants={fadeIn("", "", 0.1, 1)} className='mt-4 text-[17px] max-w-3xl leading-[30px]'>
                        {profile.overview}
                    </motion.p>

                    <div className='mt-16 flex md:flex-row lg:flex-row gap-5 flex-col'>
                        {profile.services.map((service, index) => {
                            return (<ServiceCard key={service.title} index={index} {...service} />)
                        })}
                    </div>
                </div>
            </section>
        </>
    );

}

export default Overview;
