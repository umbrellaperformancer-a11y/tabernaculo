import React from "react";
import { Card, Col, Paragraph, Row, Space, Typography } from "antd";

const { Text } = Typography;

const items = [
  {
    title: "Acolhimento",
    description: "Um espaço simples e seguro para compartilhar seu pedido.",
  },
  {
    title: "Fé em ação",
    description: "Sua mensagem será recebida com cuidado pela nossa equipe.",
  },
];

export default function InfoCards() {
  return (
    <Row gutter={[16, 16]} style={{ marginTop: 8 }}>
      {items.map((item) => (
        <Col xs={24} sm={12} key={item.title}>
          <Card
            bordered={false}
            style={{
              borderRadius: 24,
              boxShadow: "0 12px 40px rgba(75, 46, 32, 0.08)",
              height: "100%",
            }}
          >
            <Space direction="vertical" size={6}>
              <Text style={{ color: "#8b5e3c", fontWeight: 700 }}>
                {item.title}
              </Text>
              <Typography.Paragraph style={{ margin: 0, color: "#6a4a3a" }}>
                {item.description}
              </Typography.Paragraph>
            </Space>
          </Card>
        </Col>
      ))}
    </Row>
  );
}