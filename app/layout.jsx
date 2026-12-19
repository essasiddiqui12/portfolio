import "./globals.css";

export const metadata = {
  title: "Mohd Essa Siddiqui | Frontend Developer",
  description: "Selected work by Mohd Essa Siddiqui, a Mumbai-based developer building React interfaces and Node.js APIs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
