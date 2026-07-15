import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Yogalife | Aulas de Yoga Profissionais',
  description:
    'Aulas de yoga presenciais e online com foco em qualidade, confiança e bem-estar. Agende sua primeira aula e sinta a diferença.',
  metadataBase: new URL('https://example.com'),
  openGraph: {
    title: 'Yogalife | Aulas de Yoga Profissionais',
    description:
      'Aulas de yoga presenciais e online com foco em qualidade, confiança e bem-estar.',
    siteName: 'Yogalife',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
