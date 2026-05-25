import type { Metadata } from "next";
import "./globals.css";
import "./layout.css";
import NavigatorPages from "./components/NavigatorPages";

export const metadata: Metadata = {
  title: "Examen finaal",
  description: "examencillo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><div className="MainContainer">
      <div className="TitleContainer">
        <h1>Llamando al Ricardo y su Mortillo</h1>
      </div>
      <NavigatorPages/>
      {children}
    </div></body>
    </html>
  );
}
