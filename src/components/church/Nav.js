import React from "react";

export default function Navbar() {
    return (
        <nav style={styles.nav}>
            <div style={styles.container}>
                <img
                    src="/logo.png"
                    alt="Logo Igreja"
                    style={styles.logo}
                />
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        width: "100%",
        position: "fixed",
        height: "10vh",
        top: 0,
        left: 0,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(10px)",
        zIndex: 1000,
    },
    container: {
        margin: "0 auto",
        padding: "0px 20px 0px", // 👈 menos em cima, zero embaixo
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start", // 👈 sobe o logo
    },
    logo: {
        width: "220px",
        maxWidth: "50vw",
        height: "auto",
        display: "block",
        transform: "translateY(-55px)", // 👈 sobe manualmente
    },
};