import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "mcpmyapi.com - Transform Your APIs into MCP Servers",
  description: "Seamlessly convert your APIs into MCP servers. Run directly on your servers or use our SaaS platform. FastAPI package available.",
  keywords: "API, MCP server, FastAPI, API transformation, SaaS, developer tools",
  authors: [{ name: "mcpmyapi.com" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        
        <Script id="magifai-config" strategy="beforeInteractive">
          {`
            window.MagifaiWidgetConfig = {
              apiUrl: 'https://testr3sumarqwp.magify.fun',
              apiKey: 'magif_1310fe75b1c32d58119aed34ffeb899241b76c87120516c4a436117cc41d3998',
              agentId: '686317e20e44b02d22914a77',
              position: 'bottom-right',
              primaryColor: '#8B5CF6',
              secondaryColor: '#6366F1',
              agentName: 'Magif.ai Support',
              greeting: 'Hi! 👋 How can I help you today?'
            };
          `}
        </Script>
        
        <Script 
          src="https://cdn.socket.io/4.5.4/socket.io.min.js"
          strategy="beforeInteractive"
        />
        
        <Script 
          src="https://testr3sumarqwp.magify.fun/magifai-chat-widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
