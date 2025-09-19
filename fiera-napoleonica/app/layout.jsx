export const metadata = {
  title: "Fiera Napoleonica | Narzole",
  description: "Tradizione, gusto e storia - Dal 14 al 23 Novembre",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
