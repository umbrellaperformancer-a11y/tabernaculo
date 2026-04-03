import React from "react";

export default function SectionWrapper({ children }) {
  return (
    <div
      style={{
        maxWidth: 1180,
        margin: "0 auto",
        padding: "32px 16px 48px",
      }}
    >
      {children}
    </div>
  );
}