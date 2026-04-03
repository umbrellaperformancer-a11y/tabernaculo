import React, { useState } from "react";
import { Button, Card, Form, Input, Space, Typography, notification } from "antd";
import { PhoneOutlined, UserOutlined } from "@ant-design/icons";
import { savePrayerRequest } from "../../services/prayerRequests";

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

export default function PrayerForm() {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [api, contextHolder] = notification.useNotification();

  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      await savePrayerRequest(values);

      // 🔥 EVENTO DE LEAD
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "lead",
        form_name: "pedido_oracao",
        page_name: "landing_church"
      });

      api.success({
        message: "Pedido enviado com sucesso",
        description:
          "Recebemos seu pedido de oração. Em breve ele será tratado com atenção e cuidado.",
        placement: "topRight",
        duration: 5,
      });

      form.resetFields();

      setTimeout(() => {
        window.location.href =
          "https://www.instagram.com/igrejatabernaculodafeoficial/";
      }, 1500);

    } catch (error) {


      api.error({
        message: "Não foi possível enviar",
        description: "Tente novamente em alguns instantes.",
        placement: "topRight",
        duration: 5,
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 11);

    let formatted = value;

    if (value.length > 2 && value.length <= 7) {
      formatted = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    } else if (value.length > 7) {
      formatted = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    }

    form.setFieldsValue({ phone: formatted });
  };

  const normalizePhoneBeforeSubmit = (values) => {
    return {
      ...values,
      phone: values.phone?.replace(/\D/g, ""),
    };
  };

  return (
    <>
      {contextHolder}

      <Card
        id="formulario"
        bordered={false}
        style={{
          borderRadius: 28,
          boxShadow: "0 18px 60px rgba(75, 46, 32, 0.12)",
          background: "rgba(255,255,255,0.92)",
          scrollMarginTop: "110px",
        }}
        bodyStyle={{ padding: 28 }}
      >
        <Space direction="vertical" size={8} style={{ width: "100%" }}>
          <Title level={3} style={{ margin: 0, color: "#4b2e20" }}>
            Preencha seu pedido
          </Title>

          <Paragraph style={{ color: "#7a5a49", marginTop: 0 }}>
            É rápido. Deixe seus dados e seu pedido de oração abaixo.
          </Paragraph>
        </Space>

        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => handleSubmit(normalizePhoneBeforeSubmit(values))}
          style={{ marginTop: 18 }}
        >
          <Form.Item
            label="Nome"
            name="name"
            rules={[
              { required: true, message: "Por favor, informe seu nome." },
            ]}
          >
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="Digite seu nome"
              style={{ borderRadius: 14, height: 50 }}
            />
          </Form.Item>

          <Form.Item
            label="Telefone"
            name="phone"
            rules={[
              { required: true, message: "Por favor, informe seu telefone." },
              {
                validator: (_, value) => {
                  const numbers = (value || "").replace(/\D/g, "");
                  if (numbers.length < 10 || numbers.length > 11) {
                    return Promise.reject(
                      new Error("Digite um telefone válido com DDD.")
                    );
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <Input
              size="large"
              prefix={<PhoneOutlined />}
              placeholder="(11) 99999-9999"
              type="tel"
              inputMode="numeric"
              maxLength={15}
              onChange={handlePhoneChange}
              style={{ borderRadius: 14, height: 50 }}
            />
          </Form.Item>

          <Form.Item
            label="Pedido de oração"
            name="prayerRequest"
            rules={[
              {
                required: true,
                message: "Escreva seu pedido de oração.",
              },
            ]}
          >
            <TextArea
              rows={5}
              placeholder="Conte para nós como podemos orar por você"
              style={{ borderRadius: 14, resize: "none" }}
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            block
            style={{
              height: 52,
              borderRadius: 14,
              fontWeight: 700,
              background: "#8b5e3c",
              borderColor: "#8b5e3c",
              boxShadow: "0 10px 30px rgba(139, 94, 60, 0.22)",
            }}
          >
            Enviar pedido de oração
          </Button>

          <Paragraph
            style={{
              marginTop: 14,
              marginBottom: 0,
              textAlign: "center",
              color: "#8a6a57",
              fontSize: 13,
            }}
          >
            Seus dados serão recebidos com respeito e cuidado.
          </Paragraph>
        </Form>
      </Card>
    </>
  );
}