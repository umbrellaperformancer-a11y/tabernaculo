import { useEffect } from "react";

export default function GTMInitializer() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
  }, []);

  return null;
}