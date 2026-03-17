"use client";
import { motion } from "framer-motion";
import styles from "./Nexus.module.css";

export default function Nexus() {
    // Generate points on a sphere
    const points = Array.from({ length: 50 }).map((_, i) => {
        const phi = Math.acos(-1 + (2 * i) / 50);
        const theta = Math.sqrt(50 * Math.PI) * phi;
        return {
            x: 150 * Math.cos(theta) * Math.sin(phi),
            y: 150 * Math.sin(theta) * Math.sin(phi),
            z: 150 * Math.cos(phi),
        };
    });

    return (
        <div className={styles.scene}>
            <motion.div
                className={styles.sphere}
                animate={{ rotateY: 360, rotateX: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
                {points.map((point, i) => (
                    <div
                        key={i}
                        className={styles.point}
                        style={{
                            transform: `translate3d(${point.x}px, ${point.y}px, ${point.z}px)`,
                        }}
                    />
                ))}
                <div className={styles.core} />
            </motion.div>
        </div>
    );
}
