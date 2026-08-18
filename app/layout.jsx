import './globals.css';

export const metadata = {
  title: 'Pedram Nasiri | RE/MAX Your Community Realty',
  description: 'GTA real estate guidance from Pedram Nasiri, Sales Representative.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
