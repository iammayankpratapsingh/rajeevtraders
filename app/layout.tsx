import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import './style.css';
import { maps, products, site, tel } from './store';

const title = 'Cement & TMT Bar Dealer in Dhampur, Bijnor | Rajeev Traders';
const description = 'Buy ACC, Bangur and mycem cement and Sidhbali TMT bars opposite Kaliya Bala Mandir, Dhampur. Call Rajeev Traders on +91 90589 79797 for rates and stock.';
const image = site + 'materials.png';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title, description,
  alternates: { canonical: site },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
  openGraph: {
    title, description, url: site, siteName: 'Rajeev Traders', locale: 'en_IN', type: 'website',
    images: [{ url: image, alt: 'ACC, Bangur and mycem cement bags with Sidhbali TMT bars' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

const store = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite', url: site, name: 'Rajeev Traders', inLanguage: 'en-IN',
      publisher: { '@id': site + '#store' },
    },
    {
      '@type': 'Store', '@id': site + '#store', name: 'Rajeev Traders',
      url: site, description, image, logo: site + 'icon.svg', telephone: tel.slice(4),
      hasMap: maps,
      address: {
        '@type': 'PostalAddress', streetAddress: 'Opposite Kaliya Bala Mandir',
        addressLocality: 'Dhampur', addressRegion: 'Uttar Pradesh', postalCode: '246761', addressCountry: 'IN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 29.315035, longitude: 78.5038641 },
      openingHoursSpecification: [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00', closes: '20:00',
      }],
      brand: products.flatMap(p => p.brands.map(name => ({ '@type': 'Brand', name }))),
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(store).replace(/</g, '\\u003c') }}/>
    {children}
  </body></html>;
}
