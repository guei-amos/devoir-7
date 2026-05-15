import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Mon Portfolio",
  description: "Portfolio Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}