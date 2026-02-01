import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogType?: string;
  page?: string;
}

export function SEO({ 
  title = 'RESPACFO - Restoring Hope to Vulnerable Children & Youth in Nigeria',
  description = 'Faith-based NGO in Otukpo, Benue State providing orphan care, skill acquisition, counseling, and humanitarian aid to vulnerable children, youth, widows, and abuse survivors since 2003.',
  keywords = 'RESPACFO, Nigeria NGO, orphanage Benue State, child care Nigeria, skill acquisition, fashion design training, orphan sponsorship, vulnerable children, youth empowerment, humanitarian aid Nigeria, Otukpo charity, faith-based NGO, donate Nigeria, child protection',
  ogType = 'website',
  page = 'home'
}: SEOProps) {
  
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta tags
    const metaTags = [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: ogType },
      { property: 'og:site_name', content: 'RESPACFO - Restorer of Paths Care Foundation' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'author', content: 'Restorer of Paths Care Foundation' },
      { name: 'robots', content: 'index, follow' },
      { name: 'googlebot', content: 'index, follow' },
      { name: 'language', content: 'English' },
      { name: 'revisit-after', content: '7 days' },
      { name: 'theme-color', content: '#f97316' }, // Orange color
    ];

    metaTags.forEach(({ name, property, content }) => {
      const attribute = property ? 'property' : 'name';
      const value = property || name;
      let element = document.querySelector(`meta[${attribute}="${value}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    });

    // Add structured data (JSON-LD) for Organization
    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'NGO',
      name: 'Restorer of Paths Care Foundation',
      alternateName: 'RESPACFO',
      url: window.location.origin,
      logo: window.location.origin + '/logo.png',
      foundingDate: '2003',
      founder: {
        '@type': 'Person',
        name: 'Evang. Enuwa Margaret Efada',
        jobTitle: 'Founder & Director'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'No. 1 Obaganya Road',
        addressLocality: 'Otukpo',
        addressRegion: 'Benue State',
        addressCountry: 'Nigeria'
      },
      contactPoint: [{
        '@type': 'ContactPoint',
        telephone: '+234-806-808-2868',
        contactType: 'customer service',
        availableLanguage: ['English']
      }],
      email: 'respacfo@gmail.com',
      sameAs: [
        'https://www.facebook.com/search/top?q=restorer%20of%20paths%20care%20foundation'
      ],
      description: description,
      areaServed: {
        '@type': 'State',
        name: 'Benue State, Nigeria'
      },
      nonprofitStatus: 'Nonprofit501c3' // Closest equivalent
    };

    // Add page-specific structured data
    let pageSchema = null;
    
    if (page === 'donate') {
      pageSchema = {
        '@context': 'https://schema.org',
        '@type': 'DonateAction',
        recipient: {
          '@type': 'NGO',
          name: 'Restorer of Paths Care Foundation'
        },
        description: 'Support vulnerable children, orphans, and youth in Benue State, Nigeria through donations and sponsorships'
      };
    } else if (page === 'programs') {
      pageSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Child Care and Youth Development Programs',
        provider: {
          '@type': 'NGO',
          name: 'Restorer of Paths Care Foundation'
        },
        areaServed: {
          '@type': 'State',
          name: 'Benue State, Nigeria'
        },
        description: 'Orphan care, skill acquisition training, counseling services, education support, and humanitarian aid'
      };
    }

    // Remove existing schema scripts
    const existingSchemas = document.querySelectorAll('script[type="application/ld+json"]');
    existingSchemas.forEach(schema => schema.remove());

    // Add organization schema
    const orgScript = document.createElement('script');
    orgScript.type = 'application/ld+json';
    orgScript.text = JSON.stringify(organizationSchema);
    document.head.appendChild(orgScript);

    // Add page-specific schema
    if (pageSchema) {
      const pageScript = document.createElement('script');
      pageScript.type = 'application/ld+json';
      pageScript.text = JSON.stringify(pageSchema);
      document.head.appendChild(pageScript);
    }

    // Add breadcrumb schema
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: window.location.origin
        },
        ...(page !== 'home' ? [{
          '@type': 'ListItem',
          position: 2,
          name: page.charAt(0).toUpperCase() + page.slice(1),
          item: window.location.origin + '/' + page
        }] : [])
      ]
    };

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.text = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(breadcrumbScript);

  }, [title, description, keywords, ogType, page]);

  return null;
}
