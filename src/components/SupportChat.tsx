import { useEffect } from "react";

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>;
    Tawk_LoadStart?: Date;
  }
}

const SupportChat = () => {
  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    // Match widget color to site's gold primary theme
    (window.Tawk_API as any).customStyle = {
      visibility: {
        desktop: { position: 'br', xOffset: 20, yOffset: 20 },
        mobile: { position: 'br', xOffset: 10, yOffset: 10 },
      },
      zIndex: 50,
    };
    (window.Tawk_API as any).onLoad = function () {
      (window as any).Tawk_API.setWidgetColor?.('#b8962e');
    };

    const s1 = document.createElement("script");
    s1.async = true;
    // Tawk.to property 6af42f65e84c933e6cc1294a / widget 1k74ti9cl
    s1.src = "https://embed.tawk.to/6af42f65e84c933e6cc1294a/1k74ti9cl";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    document.head.appendChild(s1);

    return () => {
      document.head.removeChild(s1);
    };
  }, []);

  return null;
};

export default SupportChat;
