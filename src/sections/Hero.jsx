
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-top">
                <span>FLUTTER & ANDROID DEVELOPER</span>
                <span>BASED IN NOIDA, INDIA</span>
            </div>

            <div className="hero-content">

                <motion.h1
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9 }}
                >
                    I BUILD
                    <br />
                    DIGITAL
                    <br />
                    <span>EXPERIENCES.</span>
                </motion.h1>

                <motion.div
                    className="hero-description"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <p>
                        I'm Kush, a mobile application developer
                        passionate about building meaningful digital
                        products through thoughtful design and clean code.
                    </p>

                    <a href="#projects" className="hero-button">
                        EXPLORE MY WORK
                        <ArrowUpRight size={18} />
                    </a>
                </motion.div>

            </div>

            <div className="hero-bottom">
                <span>JAVA · FLUTTER · DART · ANDROID</span>
                <a href="#about">
                    SCROLL TO EXPLORE <ArrowDownRight size={16} />
                </a>
                <span>© 2026 KUSH SHRIVASTAVA</span>
            </div>

        </section>
    );
}

export default Hero;
