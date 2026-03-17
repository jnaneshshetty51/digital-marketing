"use client";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { BarChart, Smartphone, Monitor, Globe, PenTool, Zap } from "lucide-react";
import styles from "./Services.module.css";
import Link from "next/link";
import { services } from "@/lib/services";

function ServiceCard({ service, index }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <Link href={`/services/${service.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${styles.card} glass-panel`}
                onMouseMove={handleMouseMove}
            >
                <motion.div
                    className={styles.spotlight}
                    style={{
                        background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.1),
              transparent 80%
            )
          `,
                    }}
                />
                <div className={styles.cardContent}>
                    <div className={styles.headerGroup}>
                        <div className={styles.iconWrapper}>{service.icon}</div>
                        <h3 className={styles.cardTitle}>{service.title}</h3>
                    </div>

                    <div className={styles.taglineWrapper}>
                        <span className={styles.whyLabel}>WHY IT'S TOP:</span>
                        <p className={styles.tagline}>{service.tagline}</p>
                    </div>

                    <div className={styles.featuresWrapper}>
                        <span className={styles.offerLabel}>WHAT WE OFFER:</span>
                        <ul className={styles.featureList}>
                            {service.features.map((feature, i) => (
                                <li key={i} className={styles.featureItem}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}

export default function Services() {
    return (
        <section id="services" className={`section-padding ${styles.services}`}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.header}
                >
                    <span className={styles.label}>OUR EXPERTISE</span>
                    <h2 className={styles.title}>
                        Services That <span className="gradient-text">Drive Growth</span>
                    </h2>
                </motion.div>

                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <ServiceCard key={index} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
