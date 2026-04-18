import "./globals.css";

export const metadata = {
  title:
    "Consulate General of India, Jaffna Sri Lanka — Official Website",
  description:
    "Official website of the Consulate General of India in Jaffna, Sri Lanka. Jurisdiction: Jaffna, Killinochchi, Mullaitivu, Mannar, Vavuniya. Consular services including visa, passport, OCI card, and more.",
  keywords:
    "CGI Jaffna, Consulate General India Jaffna, India Sri Lanka, Visa Jaffna, Indian Consulate Sri Lanka, Passport Services, OCI Card",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
