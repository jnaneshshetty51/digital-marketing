import styles from "../privacy-policy/page.module.css"; // Reusing styles

export default function TermsOfService() {
    return (
        <main className={styles.main}>
            <div className="container">
                <h1 className={styles.title}>Terms of Service</h1>
                <p className={styles.date}>Last Updated: November 2024</p>

                <div className={styles.content}>
                    <p>Welcome to Astraveda. By accessing our website and using our services, you agree to comply with and be bound by the following terms and conditions.</p>

                    <h2>1. Services</h2>
                    <p>Astraveda provides digital marketing services including SEO, PPC, Social Media Management, and Web Development. All services are subject to a separate service agreement.</p>

                    <h2>2. Intellectual Property</h2>
                    <p>All content on this website, including text, graphics, logos, and code, is the property of Astraveda and is protected by copyright laws.</p>

                    <h2>3. Limitation of Liability</h2>
                    <p>Astraveda shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services.</p>

                    <h2>4. Governing Law</h2>
                    <p>These terms are governed by the laws of the jurisdiction in which Astraveda operates.</p>
                </div>
            </div>
        </main>
    );
}
