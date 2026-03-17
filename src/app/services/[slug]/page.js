import { services } from "@/lib/services";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";
import styles from "./page.module.css";

export function generateStaticParams() {
    return services.map((service) => ({
        slug: service.slug,
    }));
}

export default async function ServicePage({ params }) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);

    if (!service) {
        notFound();
    }

    return (
        <main className={styles.main}>
            <div className={styles.hero}>
                <div className={styles.heroContent}>
                    <Link href="/#services" className={styles.backLink}>
                        <ArrowLeft size={20} /> Back to Services
                    </Link>
                    <div className={styles.iconWrapper}>{service.icon}</div>
                    <h1 className={styles.title}>{service.title}</h1>
                    <p className={styles.tagline}>{service.tagline}</p>
                </div>
                <div className={styles.heroBg} />
            </div>

            <div className={`container ${styles.contentContainer}`}>
                <div className={styles.grid}>
                    <div className={styles.leftCol}>
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Overview</h2>
                            <p className={styles.description}>{service.description}</p>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>What We Offer</h2>
                            <ul className={styles.featureList}>
                                {service.features.map((feature, i) => (
                                    <li key={i} className={styles.featureItem}>
                                        <CheckCircle size={20} className={styles.checkIcon} />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Our Process</h2>
                            <div className={styles.processList}>
                                {service.process.map((step, i) => (
                                    <div key={i} className={styles.processItem}>
                                        <span className={styles.stepNumber}>0{i + 1}</span>
                                        <p className={styles.stepText}>{step}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <div className={styles.rightCol}>
                        <div className={`${styles.card} glass-panel`}>
                            <h3 className={styles.cardTitle}>Key Benefits</h3>
                            <ul className={styles.benefitList}>
                                {service.benefits.map((benefit, i) => (
                                    <li key={i} className={styles.benefitItem}>{benefit}</li>
                                ))}
                            </ul>
                            <Link href="/#contact" className="btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '30px' }}>
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
