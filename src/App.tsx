import { useState } from 'react';
import { Home } from './components/pages/Home';
import { About } from './components/pages/About';
import { Programs } from './components/pages/Programs';
import { Gallery } from './components/pages/Gallery';
import { Impact } from './components/pages/Impact';
import { Donate } from './components/pages/Donate';
import { GetInvolved } from './components/pages/GetInvolved';
import { News } from './components/pages/News';
import { Contact } from './components/pages/Contact';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Toaster } from './components/ui/sonner';
import { SEO } from './components/shared/SEO';

export type PageType = 'home' | 'about' | 'programs' | 'gallery' | 'impact' | 'donate' | 'get-involved' | 'news' | 'contact';

// SEO configurations for each page
const pageSEO: Record<PageType, { title: string; description: string; keywords?: string }> = {
  home: {
    title: 'RESPACFO - Restoring Hope to Vulnerable Children & Youth in Nigeria',
    description: 'Faith-based NGO in Otukpo, Benue State providing orphan care, skill acquisition, counseling, and humanitarian aid to vulnerable children, youth, widows, and abuse survivors since 2003.',
    keywords: 'RESPACFO, Nigeria NGO, orphanage Benue State, child care Nigeria, donate to orphans, sponsor a child Nigeria, Otukpo charity, vulnerable children, youth empowerment'
  },
  about: {
    title: 'About RESPACFO - 20+ Years of Restoring Hope in Benue State, Nigeria',
    description: 'Founded by Evang. Enuwa Margaret Efada in 2003, RESPACFO has empowered 500+ youth through skill training, cared for 52+ orphans, and transformed thousands of lives in Benue State.',
    keywords: 'RESPACFO history, Evang Margaret Efada, NGO Benue State, faith-based charity Nigeria, orphan care, child protection Nigeria'
  },
  programs: {
    title: 'Our Programs - Orphan Care, Skill Training & Youth Empowerment | RESPACFO',
    description: 'Comprehensive programs including The Potter\'s Place Orphanage, fashion design training, counseling services, education support, HIV/AIDS awareness, and humanitarian relief in Benue State.',
    keywords: 'orphanage programs, skill acquisition Nigeria, fashion design training, child counseling, education sponsorship, humanitarian aid, youth empowerment programs'
  },
  gallery: {
    title: 'Photo Gallery - See Our Impact on Children & Communities | RESPACFO',
    description: 'Browse photos of our orphanage, skill training graduations, holiday camps, humanitarian outreach, and the transformed lives of children and youth we serve.',
    keywords: 'RESPACFO photos, orphanage Nigeria, charity work images, skill training graduation, community outreach'
  },
  impact: {
    title: 'Impact Stories - Real Lives Transformed by RESPACFO',
    description: 'Read inspiring testimonials from orphans, skill training graduates, abuse survivors, and families whose lives have been restored through RESPACFO\'s programs.',
    keywords: 'success stories Nigeria, orphan testimonials, skill training success, life transformation, charity impact'
  },
  donate: {
    title: 'Donate & Sponsor - Support Vulnerable Children in Nigeria | RESPACFO',
    description: 'Make a tax-deductible donation or sponsor a child, education, or skill training. 100% of funds go directly to programs. Secure bank transfer to First Bank Nigeria.',
    keywords: 'donate Nigeria, sponsor a child, charity donation, orphan sponsorship, education sponsorship, skill training sponsorship, First Bank Nigeria donation'
  },
  'get-involved': {
    title: 'Get Involved - Volunteer & Partner with RESPACFO',
    description: 'Join our mission! Volunteer at The Potter\'s Place, teach vocational skills, mentor youth, organize events, or partner with us to restore hope to vulnerable communities.',
    keywords: 'volunteer Nigeria, NGO volunteer opportunities, teach in Nigeria, charity partnership, corporate social responsibility Nigeria'
  },
  news: {
    title: 'News & Updates - Latest from RESPACFO',
    description: 'Stay informed about RESPACFO\'s latest programs, events, success stories, and impact in Benue State. Read about our annual holiday camps, graduations, and community outreach.',
    keywords: 'RESPACFO news, charity updates Nigeria, NGO events, holiday camp, skill training graduation'
  },
  contact: {
    title: 'Contact RESPACFO - Reach Our Team in Otukpo, Benue State',
    description: 'Get in touch with RESPACFO. Located at No. 1 Obaganya Road, Otukpo. Call +234 806 808 2868, WhatsApp, or email respacfo@gmail.com. We respond within 24 hours.',
    keywords: 'contact RESPACFO, Otukpo NGO, Benue State charity, phone number, email address, visit orphanage'
  }
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'programs':
        return <Programs />;
      case 'gallery':
        return <Gallery />;
      case 'impact':
        return <Impact />;
      case 'donate':
        return <Donate />;
      case 'get-involved':
        return <GetInvolved />;
      case 'news':
        return <News />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO 
        title={pageSEO[currentPage].title}
        description={pageSEO[currentPage].description}
        keywords={pageSEO[currentPage].keywords}
        page={currentPage}
      />
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
      <Toaster position="top-right" />
    </div>
  );
}