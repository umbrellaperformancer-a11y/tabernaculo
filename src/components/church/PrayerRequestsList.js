import React, { useEffect, useState } from "react";
import {
  Card,
  List,
  Typography,
  Tag,
  Button,
  Space,
  message,
  Spin,
  Empty,
} from "antd";
import { WhatsAppOutlined, UserOutlined, CalendarOutlined } from "@ant-design/icons";
import {
  collection,
  getDocs,
  orderBy,
  query,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase/config";

const { Title, Text, Paragraph } = Typography;

export default function PrayerRequestsList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState(null);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const q = query(
        collection(db, "prayerRequests"),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      }));

      setRequests(data);
    } catch (error) {
      console.error("Erro ao buscar pedidos:", error);
      message.error("Não foi possível carregar os pedidos de oração.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "Data indisponível";

    return timestamp.toDate().toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleSendWhatsApp = async (item) => {
    try {
      setSendingId(item.id);

      const phone = String(item.phone || "").replace(/\D/g, "");

      if (!phone) {
        message.warning("Esse pedido não possui telefone válido.");
        return;
      }

      const text = `Olá ${item.name}, tudo bem? Recebi o seu pedido de oração 🙏🏼`;
      const whatsappUrl = `https://wa.me/55${phone}?text=${encodeURIComponent(text)}`;

      await updateDoc(doc(db, "prayerRequests", item.id), {
        status: "enviado",
        respondedAt: serverTimestamp(),
      });

      window.open(whatsappUrl, "_blank");

      setRequests((prev) =>
        prev.map((request) =>
          request.id === item.id
            ? {
                ...request,
                status: "enviado",
              }
            : request
        )
      );

      message.success("Status atualizado como enviado.");
    } catch (error) {
      console.error("Erro ao enviar WhatsApp:", error);
      message.error("Não foi possível atualizar o status.");
    } finally {
      setSendingId(null);
    }
  };

  return (
    <Card
      style={{
        borderRadius: 16,
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
      }}
    >
      <Space direction="vertical" size="small" style={{ width: "100%" }}>
        <Title level={3} style={{ marginBottom: 0 }}>
          Pedidos de Oração
        </Title>
        <Text type="secondary">
          Organizado do mais antigo para o mais novo
        </Text>
      </Space>

      <div style={{ marginTop: 24 }}>
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <Spin size="large" />
          </div>
        ) : requests.length === 0 ? (
          <Empty description="Nenhum pedido encontrado" />
        ) : (
          <List
            itemLayout="vertical"
            dataSource={requests}
            renderItem={(item) => (
              <List.Item
                key={item.id}
                style={{
                  padding: 20,
                  marginBottom: 16,
                  border: "1px solid #f0f0f0",
                  borderRadius: 14,
                  background: "#fff",
                }}
                actions={[
                  <Button
                    key="whatsapp"
                    type="primary"
                    icon={<WhatsAppOutlined />}
                    loading={sendingId === item.id}
                    onClick={() => handleSendWhatsApp(item)}
                  >
                    Responder no WhatsApp
                  </Button>,
                ]}
              >
                <Space
                  direction="vertical"
                  size="middle"
                  style={{ width: "100%" }}
                >
                  <Space wrap>
                    <Tag color="blue" icon={<UserOutlined />}>
                      {item.name || "Sem nome"}
                    </Tag>

                    <Tag color={item.status === "enviado" ? "green" : "orange"}>
                      {item.status === "enviado" ? "Respondido" : "Pendente"}
                    </Tag>

                    <Tag icon={<CalendarOutlined />}>
                      {formatDate(item.createdAt)}
                    </Tag>
                  </Space>

                  <div>
                    <Text strong>Telefone: </Text>
                    <Text>{item.phone || "Não informado"}</Text>
                  </div>

                  <div>
                    <Text strong>Pedido:</Text>
                    <Paragraph style={{ marginTop: 8, marginBottom: 0 }}>
                      {item.prayerRequest || "Sem descrição"}
                    </Paragraph>
                  </div>
                </Space>
              </List.Item>
            )}
          />
        )}
      </div>
    </Card>
  );
}