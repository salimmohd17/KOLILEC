import { useEffect } from 'react';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
import Footer from './components/Footer';
import Header from './components/Header';
import HintPage from './HintPage';
import HomePage from './HomePage';
import ProgrammesPage from './ProgrammesPage';
import StoriesPage from './StoriesPage';

const pageRoutes = {
  '/about': AboutPage,
  '/programmes': ProgrammesPage,
  '/hint': HintPage,
  '/stories': StoriesPage,
  '/contact': ContactPage,
};

const pageMetadata = {
  '/': {
    title: 'KOLILEC | Kwale Literacy, Community Programmes & HINT Connect',
    description: 'Discover KOLILEC, Kwale Open Literacy, Innovation and Livelihood Empowerment CBO. We support literacy, youth, community programmes and HINT Connect in Kwale County, Kenya.',
  },
  '/about': {
    title: 'About KOLILEC | Literacy & Community Empowerment in Kwale',
    description: 'Learn about KOLILEC, a youth-led organization advancing literacy, innovation and sustainable livelihoods in Msambweni and Kwale County, Kenya.',
  },
  '/programmes': {
    title: 'KOLILEC Programmes | House of Voices, Artika & Watu Wote Soko',
    description: 'Explore KOLILEC community programmes in Kwale: House of Voices, Artika creative arts and Watu Wote Soko for local enterprise and livelihoods.',
  },
  '/hint': {
    title: 'HINT Connect | Find Verified Local Skills in Kwale | KOLILEC',
    description: 'HINT Connect helps people discover verified local skills, service providers and enterprises in Kwale County, Kenya, through KOLILEC’s community network.',
  },
  '/stories': {
    title: 'Community Stories from Kwale County | KOLILEC',
    description: 'Read stories and perspectives from youth, self-help groups and community leaders working with KOLILEC across Kwale County, Kenya.',
  },
  '/contact': {
    title: 'Contact KOLILEC | Kwale County, Kenya',
    description: 'Contact KOLILEC to ask about literacy, community programmes, HINT Connect, partnerships or volunteering in Kwale County, Kenya.',
  },
};

export default function App() {
  const route = window.location.pathname.replace(/\/+$/, '') || '/';
  const metadataRoute = pageMetadata[route] ? route : '/';
  const Page = pageRoutes[route] || HomePage;
  const metadata = pageMetadata[metadataRoute];

  useEffect(() => {
    const canonicalUrl = `https://kolilec.org${metadataRoute}`;
    document.title = metadata.title;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('name', 'description', metadata.description);
    setMeta('property', 'og:title', metadata.title);
    setMeta('property', 'og:description', metadata.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', metadata.title);
    setMeta('name', 'twitter:description', metadata.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [metadata, metadataRoute]);

  return <>
    <Header/>
    <main><Page/></main>
    <Footer/>
  </>;
}
