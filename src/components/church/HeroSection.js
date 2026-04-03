import React from "react";
import { Typography, Space, Button, message } from "antd";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config"

const { Title, Paragraph } = Typography;

export default function HeroSection() {
  const handlePrayerClick = async () => {
    try {
      await addDoc(collection(db, "cliquesOracao"), {
        origem: "hero_section",
        botao: "Pedir oração agora",
        criadoEm: serverTimestamp(),
        pagina: window.location.pathname,
        userAgent: navigator.userAgent,
      });

      const element = document.getElementById("formulario");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } catch (error) {
      console.error("Erro ao salvar clique no Firebase:", error);
      message.error("Não foi possível registrar a ação.");
    }
  };

  return (
    <div
      style={{
        borderRadius: 14,
        position: "relative",
        width: "100%",
        minHeight: "45vh",
        marginTop: "80px",
        marginBottom: "20px",
        display: "flex",
        alignItems: "center",
        padding: "40px 20px",
        color: "#fff",
        backgroundImage: "url('/bispo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      <div
        style={{
          borderRadius: 14,
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.85) 60%, #000 100%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, maxWidth: 600 }}>
        <Space direction="vertical" size={18}>
          <Title
            style={{
              color: "#fff",
              margin: 0,
              fontSize: "clamp(1.8rem, 6vw, 2.6rem)",
              lineHeight: 1.2,
            }}
          >
            Nós vamos orar por você.
          </Title>

          <Paragraph
            style={{
              color: "rgba(255,255,255,0.85)",
              fontSize: 16,
              marginBottom: 0,
            }}
          >
            Na Tabernáculo da Fé, levantamos diariamente pedidos de oração por
            pessoas que precisam de ajuda, paz e direção.
          </Paragraph>

          <Button
            size="large"
            onClick={handlePrayerClick}
            style={{
              height: 54,
              borderRadius: 14,
              fontWeight: 700,
              background: "#fff",
              color: "#4b2e20",
              border: "none",
              boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 15px 40px rgba(0,0,0,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(0,0,0,0.25)";
            }}
          >
            Pedir oração agora
          </Button>
        </Space>
      </div>
    </div>
  );
}