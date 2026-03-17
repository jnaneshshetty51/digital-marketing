"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import styles from "./page.module.css";

export default function ContactPage() {
    return (
        <main className={styles.main}>
            <section className={styles.hero}>
                <div className="container">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={styles.title}
                    >
                        Get in <span className="gradient-text">Touch</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={styles.subtitle}
                    >
                        Ready to start your next project? We're here to help.
                    </motion.p>
                </div>
                <div className={styles.heroBg} />
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.info}>
                            <h2 className={styles.sectionTitle}>Contact Information</h2>
                            <p className={styles.text}>
                                Fill out the form or reach out to us directly. We usually respond within 24 hours.
                            </p>

                            <div className={styles.contactDetails}>
                                <div className={styles.detail}>
                                    <div className={styles.iconWrapper}><Mail size={24} /></div>
                                    <div>
                                        <span className={styles.label}>Email</span>
                                        <a href="mailto:hello@astraveda.io" className={styles.link}>hello@astraveda.io</a>
                                    </div>
                                </div>
                                <div className={styles.detail}>
                                    <div className={styles.iconWrapper}><Phone size={24} /></div>
                                    <div>
                                        <span className={styles.label}>Phone</span>
                                        <a href="tel:+15551234567" className={styles.link}>+1 (555) 123-4567</a>
                                    </div>
                                </div>
                                <div className={styles.detail}>
                                    <div className={styles.iconWrapper}><MapPin size={24} /></div>
                                    <div>
                                        <span className={styles.label}>Office</span>
                                        <span className={styles.value}>123 Innovation Dr, Tech City</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={`${styles.formWrapper} glass-panel`}>
                            <form className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name">Name</label>
                                    <input type="text" id="name" placeholder="John Doe" className={styles.input} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" placeholder="john@example.com" className={styles.input} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="subject">Subject</label>
                                    <input type="text" id="subject" placeholder="Project Inquiry" className={styles.input} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="message">Message</label>
                                    <textarea id="message" rows={5} placeholder="Tell us about your project..." className={styles.textarea}></textarea>
                                </div>
                                <button type="submit" className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
                                    Send Message <Send size={18} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
