"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <section id="contact" className={`section-padding ${styles.contact}`}>
            <div className="container">
                <div className={styles.grid}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={styles.info}
                    >
                        <h2 className={styles.title}>Let's Create Something Amazing</h2>
                        <p className={styles.description}>
                            Ready to take your brand to the next level? Get in touch with us today.
                        </p>

                        <div className={styles.contactDetails}>
                            <div className={styles.detail}>
                                <div className={styles.iconWrapper}><Mail size={20} /></div>
                                <span>hello@astraveda.io</span>
                            </div>
                            <div className={styles.detail}>
                                <div className={styles.iconWrapper}><Phone size={20} /></div>
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className={styles.detail}>
                                <div className={styles.iconWrapper}><MapPin size={20} /></div>
                                <span>123 Innovation Dr, Tech City</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className={`${styles.form} glass-panel`}
                    >
                        <div className={styles.formGroup}>
                            <label>Name</label>
                            <input type="text" placeholder="John Doe" className={styles.input} />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Email</label>
                            <input type="email" placeholder="john@example.com" className={styles.input} />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Message</label>
                            <textarea placeholder="Tell us about your project..." rows={4} className={styles.textarea} />
                        </div>
                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                            Send Message
                        </button>
                    </motion.form>
                </div>

                <div className={styles.footer}>
                    <p>© 2024 Astraveda. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
}
