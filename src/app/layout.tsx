import type { Metadata } from "next";
import "./globals.css";
import CursorTrail from "@/components/shared/CursorTrail";

export const metadata: Metadata = {
  title: "Manifested — Panbhu & Ranjitha",
  description: "A love story told through code, music, and memory. Happy Birthday Ranjitha.",
  openGraph: {
    title: "Manifested — The Story of Panbhu & Ranjitha",
    description: "What began as a song became a story. What began as a dream became reality.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.onerror = function(message, source, lineno, colno, error) {
                var div = document.createElement('div');
                div.style.position = 'fixed';
                div.style.top = '0';
                div.style.left = '0';
                div.style.width = '100%';
                div.style.background = 'red';
                div.style.color = 'white';
                div.style.padding = '20px';
                div.style.zIndex = '999999';
                div.style.fontFamily = 'monospace';
                div.style.whiteSpace = 'pre-wrap';
                div.innerText = 'Error: ' + message + '\\nSource: ' + source + '\\nLine: ' + lineno + ':' + colno + '\\nStack: ' + (error ? error.stack : 'N/A');
                document.body.appendChild(div);
              };
              window.onunhandledrejection = function(event) {
                var div = document.createElement('div');
                div.style.position = 'fixed';
                div.style.top = '0';
                div.style.left = '0';
                div.style.width = '100%';
                div.style.background = 'orange';
                div.style.color = 'white';
                div.style.padding = '20px';
                div.style.zIndex = '999999';
                div.style.fontFamily = 'monospace';
                div.style.whiteSpace = 'pre-wrap';
                div.innerText = 'Unhandled Rejection: ' + (event.reason ? (event.reason.message || event.reason) : 'N/A') + '\\nStack: ' + (event.reason ? event.reason.stack : 'N/A');
                document.body.appendChild(div);
              };
            `
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}