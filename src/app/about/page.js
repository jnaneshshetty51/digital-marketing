"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./page.module.css";

export default function AboutPage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.title}
                    >
                        We Are <span className="gradient-text">Astraveda</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={styles.subtitle}
                    >
                        Bridging the gap between visionary brands and digital reality.
                    </motion.p>
                </div>
                <div className={styles.heroBg} />
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.content}>
                            <h2 className={styles.sectionTitle}>Our Story</h2>
                            <p className={styles.text}>
                                Founded in 2024, Astraveda emerged from a simple belief: digital marketing shouldn't just be about metrics; it should be about meaningful connection. We saw a landscape cluttered with noise and decided to create a signal.
                            </p>
                            <p className={styles.text}>
                                Our name, derived from "Astra" (Star) and "Veda" (Knowledge), reflects our mission to guide brands through the digital cosmos with wisdom and brilliance. We combine data-driven precision with artistic intuition to craft campaigns that don't just reach audiences—they resonate with them.
                            </p>
                        </div>
                        <div className={styles.imageWrapper}>
                            {/* Placeholder for team/office image - using a gradient for now */}
                            <div className={styles.placeholderImage} />
                        </div>
                    </div>
                </div>
            </section>

            <section className={`section-padding ${styles.valuesSection}`}>
                <div className="container">
                    <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '60px' }}>Our Core Values</h2>
                    <div className={styles.valuesGrid}>
                        {[
                            { title: "Innovation", desc: "We don't follow trends; we set them." },
                            { title: "Transparency", desc: "No hidden fees, no jargon. Just results." },
                            { title: "Excellence", desc: "Good enough is never enough for us." },
                            { title: "Partnership", desc: "Your growth is our growth." }
                        ].map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`${styles.valueCard} glass-panel`}
                            >
                                <h3 className={styles.valueTitle}>{value.title}</h3>
                                <p className={styles.valueDesc}>{value.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
