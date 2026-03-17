"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./page.module.css";
import { projects } from "@/lib/projects";

const categories = ["All", "Web Design", "App Development", "Branding", "Marketing"];

export default function WorkPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.title}
                    >
                        Selected <span className="gradient-text">Work</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={styles.subtitle}
                    >
                        A showcase of our most impactful projects and creative endeavors.
                    </motion.p>
                </div>
                <div className={styles.heroBg} />
            </section>

            <section className="section-padding">
                <div className="container">
                    {/* Filter Tabs */}
                    <div className={styles.filterContainer}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`${styles.filterBtn} ${activeCategory === cat ? styles.activeFilter : ""}`}
                            >
                                {cat}
                                {activeCategory === cat && (
                                    <motion.div
                                        layoutId="activeFilter"
                                        className={styles.activeFilterBg}
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Masonry Grid */}
                    <motion.div layout className={styles.masonryGrid}>
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project) => (
                                <motion.div
                                    layout
                                    key={project.title}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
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
                                        <div className={styles.overlay}>
                                            <div className={styles.projectInfo}>
                                                <span className={styles.category}>{project.category}</span>
                                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                                <p className={styles.projectDesc}>{project.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
