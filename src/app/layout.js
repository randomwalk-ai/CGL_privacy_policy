import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Life Lab - Conway's Game of Life | Random Walk AI",
  description: "Experience a state-of-the-art interactive simulator for Conway's Game of Life, powered by Random Walk AI. Free, secure, and fully client-side.",
  keywords: ["Conway's Game of Life", "Cellular Automata", "Next.js", "Random Walk AI", "Life Lab", "Simulation", "HTML5 Canvas"],
  authors: [{ name: "Random Walk AI" }],
  openGraph: {
    title: "Life Lab - Conway's Game of Life",
    description: "An elegant, interactive simulator for Conway's Game of Life with rich presets, speed controls, and statistics.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${firaCode.variable}`}>
      <body style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
        <Header />
        <main>{children}</main>
        <footer style={footerStyle}>
          <div style={footerContainerStyle}>
            <p>© {new Date().getFullYear()} Random Walk AI. All rights reserved.</p>
            <p style={footerSubStyle}>Life Lab operates entirely locally on your device.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

const footerStyle = {
  padding: "2rem 1.5rem",
  borderTop: "1px solid var(--card-border)",
  backgroundColor: "rgba(3, 3, 5, 0.9)",
  textAlign: "center",
  fontSize: "0.875rem",
  color: "var(--text-muted)",
};

const footerContainerStyle = {
  maxWidth: "var(--max-width)",
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  alignItems: "center",
};

const footerSubStyle = {
  fontSize: "0.75rem",
  color: "var(--text-dark)",
};
