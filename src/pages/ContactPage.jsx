import ContactSection from './components/ContactSection';
import FAQSection from './components/FAQSection';
import PageBanner from './components/PageBanner';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        label="REACH OUT"
        title="Start a conversation with"
        emphasis="our team."
        description="Whether you want to volunteer, partner on a project, or learn more about our programmes in Kwale County, we’re here."
        badge={{ eyebrow: 'OFFICE LOCATION', value: 'Kwale County, Kenya' }}
        image="/call.jpeg"
        imageAlt="Community conversation with KOLILEC team"
      />
      <ContactSection />
      <FAQSection />
    </>
  );
}
