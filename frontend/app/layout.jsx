import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Career Strategist",
  description: "Your personalized AI-powered career and skills advisor.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* We apply the dark theme background here */}
        <main className="bg-black min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}