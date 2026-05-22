import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import StickyCallCTA from '@/components/layout/StickyCallCTA';
import { getLocalBusinessSchema } from '@/lib/schema';
import { constructMetadata } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const poppins = Poppins({
  weight: ['400', '600', '700', '900'],
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = constructMetadata({
  title: 'Alum Creek Heating & Cooling LLC | Marengo, OH HVAC',
  description: 'Trusted heating and cooling service in Marengo, OH since 2002. Offering emergency HVAC repair, furnace replacement, AC install, and geothermal heating. Call (419) 253-9445.',
  path: '',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const businessSchema = getLocalBusinessSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <head>
        {/* Inject JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-sand-light text-forest-charcoal">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <StickyCallCTA />
      </body>
    </html>
  );
}
