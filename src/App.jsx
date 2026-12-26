import { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { SERVICES } from './data/content.js';
import { setPageMeta } from './utils/navigation.js';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { WhatsAppFloat } from './components/WhatsAppFloat.jsx';
import { ScrollProgress } from './components/reactbits/ScrollProgress.jsx';
import { Home } from './pages/Home.jsx';
import { About } from './pages/About.jsx';
import { Solutions } from './pages/Solutions.jsx';
import { Service } from './pages/Service.jsx';
import { Work } from './pages/Work.jsx';
import { Team } from './pages/Team.jsx';
import { Contact } from './pages/Contact.jsx';
import { Privacy } from './pages/Privacy.jsx';
import { Terms } from './pages/Terms.jsx';

export function App() {
  const [route, setRoute] = useState(() => location.hash.slice(1));

  useEffect(() => {
    const onHash = () => setRoute(location.hash.slice(1));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const service = SERVICES.find((s) => `service-${s.id}` === route);

  // Per-page SEO titles & descriptions
  useEffect(() => {
    if (service) {
      setPageMeta(
        `${service.name} Services | Intellixsoft Bahawalpur`,
        `${service.tagline} Offered by Intellixsoft, a software company in Bahawalpur, Pakistan.`
      );
      return;
    }
    const meta = {
      about: ['About Us | Intellixsoft — Software Company in Bahawalpur', 'Meet Intellixsoft, a software development and digital solutions team based in Bahawalpur, Pakistan serving local and international clients.'],
      services: ['Services & Packages | Intellixsoft', 'Explore Web Development, Machine Learning, Digital Marketing, Graphic Design, YouTube Automation, and Facebook Automation packages in PKR and USD.'],
      solutions: ['Services & Packages | Intellixsoft', 'Explore Intellixsoft services, industries supported, and starting packages.'],
      work: ['Our Work & Concept Showcases | Intellixsoft', 'Inspect clearly labeled concept showcases covering web development, machine learning, graphic design, marketing, and automation.'],
      team: ['Our Team | Intellixsoft', 'Meet the specialists behind Intellixsoft across development, ML, design, marketing, and automation.'],
      contact: ['Contact Us | Intellixsoft Bahawalpur', 'Start your project with Intellixsoft via WhatsApp or email. Software company in Bahawalpur, Pakistan.'],
      privacy: ['Privacy Policy | Intellixsoft', 'How Intellixsoft handles inquiry details and client confidentiality.'],
      terms: ['Terms & Conditions | Intellixsoft', 'Engagement terms, scope, ownership, and support policies for Intellixsoft.'],
    };
    const [title, desc] = meta[route] || [
      'Intellixsoft — Software Company in Bahawalpur | Web, AI/ML & Digital Solutions',
      'Intellixsoft is a software company in Bahawalpur, Pakistan providing web development, machine learning, graphic design, digital marketing, YouTube automation, and Facebook automation.',
    ];
    setPageMeta(title, desc);
  }, [route, service]);

  const renderPage = () => {
    if (service) return <Service key={route} s={service} />;
    switch (route) {
      case 'about':
        return <About />;
      case 'services':
      case 'solutions':
        return <Solutions />;
      case 'work':
        return <Work />;
      case 'team':
        return <Team />;
      case 'contact':
        return <Contact />;
      case 'privacy':
        return <Privacy />;
      case 'terms':
        return <Terms />;
      default:
        return <Home />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--tx)]">
        <ScrollProgress />
        <Header route={route} />
        <div className="flex-1">{renderPage()}</div>
        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
