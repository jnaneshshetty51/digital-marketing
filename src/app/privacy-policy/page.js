import styles from "./page.module.css";

export default function PrivacyPolicy() {
    return (
        <main className={styles.main}>
            <div className="container">
                <h1 className={styles.title}>Privacy Policy</h1>
                <p className={styles.date}>Last Updated: November 2024</p>

                <div className={styles.content}>
                    <p>At Astraveda, we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.</p>

                    <h2>1. Information We Collect</h2>
                    <p>We may collect personal information such as your name, email address, phone number, and company details when you fill out our contact forms or subscribe to our newsletter.</p>

                    <h2>2. How We Use Your Information</h2>
                    <p>We use your information to respond to inquiries, provide services, improve our website, and send marketing communications (which you can opt out of at any time).</p>

                    <h2>3. Data Security</h2>
                    <p>We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure.</p>

                    <h2>4. Contact Us</h2>
                    <p>If you have any questions about this policy, please contact us at hello@astraveda.io.</p>
                </div>
            </div>
        </main>
    );
}
