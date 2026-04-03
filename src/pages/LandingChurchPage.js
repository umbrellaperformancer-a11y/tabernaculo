import React from "react";
import { Col, Layout, Row } from "antd";
import HeroSection from "../components/church/HeroSection";
import InfoCards from "../components/church/InfoCards";
import PrayerForm from "../components/church/PrayerForm";
import SectionWrapper from "../components/church/SectionWrapper";
import Navbar from "../components/church/Nav";
import FadeInSection from "../components/church/FadeInSection";
import { BrowserRouter, Routes, Route } from "react-router-dom";


const { Content } = Layout;

export default function LandingChurchPage() {
  return (
      <Layout
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #f7efe6 0%, #fffaf5 55%, #f2e5d7 100%)",
        }}
      >
        <Content>
          <SectionWrapper>
            <Row gutter={[32, 32]} align="middle" style={{ minHeight: "100vh" }}>
              <Col xs={24} md={12}>
                <Navbar></Navbar>
                <FadeInSection>
                  <HeroSection />
                </FadeInSection>
                <FadeInSection delay={200}>
                  <InfoCards />
                </FadeInSection>
              </Col>

              <Col xs={24} md={12}>
                <FadeInSection delay={200}>
                  <PrayerForm />
                </FadeInSection>
              </Col>
            </Row>
          </SectionWrapper>
        </Content>
      </Layout>
  );
}