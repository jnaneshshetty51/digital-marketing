"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";
import Nexus from "./Nexus";
import { useRef } from "react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

    return (
        <section ref={ref} className={styles.hero}>
            <div className={styles.bgWrapper}>
                <div className={styles.stars}></div>
                <div className={styles.nebula}></div>
            </div>

            <div className={`container ${styles.heroContainer}`}>
                <motion.div
                    style={{ y: yText, opacity: opacityText }}
                    className={styles.content}
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={styles.title}
                    >
                        ELEVATE YOUR <br />
                        <span className={styles.gradientText}>DIGITAL PRESENCE</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className={styles.description}
                    >
                        We craft data-driven strategies and stunning experiences for forward-thinking brands.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className={styles.actions}
                    >
                        <a href="#contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
                            Start Project <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </a>
                        <a href="#portfolio" className={styles.btnSecondary} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
                            View Our Work
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    style={{ scale: scaleImg }}
                    className={styles.visual}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className={styles.nexusWrapper}
                    >
                        <Nexus />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
