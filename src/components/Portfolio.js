"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Portfolio.module.css";

const projects = [
    {
        title: "Neon Tech",
        category: "Branding & Web Design",
        image: "/assets/project-neon.png"
    },
    {
        title: "Future Finance",
        category: "App Development",
        image: "/assets/project-finance.png"
    },
    {
        title: "Eco Energy",
        category: "Marketing Campaign",
        image: "/assets/project-eco.png"
    }
];

export default function Portfolio() {
    return (
        <section id="portfolio" className={`section - padding ${styles.portfolio} `}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Selected Work</h2>
                    <a href="#contact" className={styles.viewAll}>View All Projects</a>
                </div>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={styles.projectCard}
                        >
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    className={styles.projectImage}
                                />
                            </div>
                            <div className={styles.overlay}>
                                <div className={styles.projectInfo}>
                                    <span className={styles.category}>{project.category}</span>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
