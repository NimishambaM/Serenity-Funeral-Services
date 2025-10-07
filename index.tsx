import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// --- Helper Data & Types ---
const contactInfo = {
  primary: { name: 'Anil Kumar', phone: '9035825130' },
  secondary: { name: 'Nimisha', phone: '8660754475' },
  email: 'funeralservicesserenity@gmail.com',
  address: 'Bangalore, India',
};

const services = [
  {
    icon: '✈️',
    title: 'Dead Body Transportation',
    description: 'Dignified transportation by Air, Train, or Road, across India and internationally.',
  },
  {
    icon: '🔥',
    title: 'Cremation Services',
    description: 'Complete and respectful cremation arrangements at the location of your choice.',
  },
  {
    icon: '🕊️',
    title: 'Funeral Arrangements',
    description: 'Comprehensive planning and management of all funeral rites and ceremonies.',
  },
  {
    icon: '💧',
    title: 'Asthi Visarjan Services',
    description: 'Sacred immersion of ashes at holy places like Kashi, Prayagraj, and Haridwar.',
  },
  {
    icon: '🧊',
    title: 'Embalming Services',
    description: 'Professional embalming and mortuary services to preserve the deceased.',
  },
  {
    icon: '🌍',
    title: 'International Repatriation',
    description: 'Handling all customs and documentation for bringing your loved ones home.',
  },
];

const testimonials = [
    {
        quote: "Serenity Funeral Services handled everything with such grace and professionalism during our most difficult time. We are eternally grateful.",
        name: "R. Sharma",
        location: "Delhi"
    },
    {
        quote: "The team was incredibly compassionate and responsive. They took care of all the arrangements, allowing our family to grieve in peace.",
        name: "P. Mehta",
        location: "Mumbai"
    },
    {
        quote: "From transportation to the final rites, every detail was managed perfectly. Thank you for your exceptional service.",
        name: "S. Iyer",
        location: "Chennai"
    }
];

const faqData = [
    {
        question: "What areas do you serve?",
        answer: "We proudly offer our services across all of India, ensuring we can assist you wherever you are."
    },
    {
        question: "Are your services available 24/7?",
        answer: "Yes, we understand that needs can arise at any time. Our team is available 24 hours a day, 7 days a week to provide immediate assistance."
    },
    {
        question: "How do you handle transportation?",
        answer: "We provide dignified transportation by air, train, and road, both domestically and internationally. We manage all the necessary arrangements and documentation."
    },
    {
        question: "Can you accommodate different religious customs?",
        answer: "Absolutely. We respect all faiths and traditions and will work closely with you to ensure all ceremonies are conducted according to your specific customs and wishes."
    },
    {
        question: "What is involved in pre-need planning?",
        answer: "Pre-need planning allows you to make funeral arrangements in advance. This includes documenting your wishes, selecting services, and handling financial aspects, which eases the emotional and financial burden on your family later."
    }
];


// --- Main App Component ---
const App = () => {
  return (
    <>
      <style>{`
        @media (max-width: 820px) {
          .desktop-nav {
            display: none;
          }
          .mobile-nav-toggle {
            display: flex;
          }
          .logo {
            font-size: 20px !important;
          }
          .heroTitle {
            font-size: 36px !important;
          }
          .heroSubtitle {
            font-size: 18px !important;
          }
          .aboutContentGrid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .preNeedContentGrid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (min-width: 821px) {
          .mobile-nav-toggle {
            display: none;
          }
        }
      `}</style>
      <div style={styles.app}>
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <WhyChooseUsSection />
          <AboutUsSection />
          <PreNeedPlanningSection />
          <TestimonialsSection />
          <FAQSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTopButton />
      </div>
    </>
  );
};

// --- Section Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMobileMenuOpen]);
  
  const headerStyles = {
    ...styles.header,
    ...(isScrolled ? styles.headerScrolled : {}),
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerOffset = 80; // Height of the fixed header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
      { href: '#services', label: 'Services' },
      { href: '#pre-need', label: 'Pre-planning' },
      { href: '#about', label: 'About' },
      { href: '#faq', label: 'FAQ' },
      { href: '#contact', label: 'Contact' }
  ];

  return (
    <header style={headerStyles}>
      <div style={styles.container}>
        <div style={styles.headerContent}>
          <a href="#" style={styles.logo} className="logo" aria-label="Serenity Funeral Services, homepage">Serenity Funeral Services</a>
          <nav style={styles.nav} className="desktop-nav">
            {navLinks.map(link => (
                 <a key={link.href} href={link.href} style={styles.navLink} onClick={(e) => handleNavClick(e, link.href)}>{link.label}</a>
            ))}
            <a href={`tel:${contactInfo.primary.phone}`} style={styles.callButton}>Call Now</a>
          </nav>
          <button
            style={styles.mobileNavToggle}
            className="mobile-nav-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            <div style={{...styles.hamburgerBar, ...(isMobileMenuOpen ? styles.hamburgerBar1Open : {})}} />
            <div style={{...styles.hamburgerBar, ...(isMobileMenuOpen ? styles.hamburgerBar2Open : {})}} />
            <div style={{...styles.hamburgerBar, ...(isMobileMenuOpen ? styles.hamburgerBar3Open : {})}} />
          </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div id="mobile-nav-menu" style={styles.mobileNavOverlay}>
          <nav style={styles.mobileNavMenu}>
             {navLinks.map(link => (
                 <a key={link.href} href={link.href} style={styles.mobileNavLink} onClick={(e) => handleNavClick(e, link.href)}>{link.label}</a>
            ))}
            <a href={`tel:${contactInfo.primary.phone}`} style={{...styles.callButton, ...styles.mobileCallButton}}>Call Now</a>
          </nav>
        </div>
      )}
    </header>
  );
};

const HeroSection = () => (
  <section style={styles.hero}>
    <div style={styles.heroOverlay}>
      <div style={styles.container}>
        <div style={styles.heroText}>
          <h1 style={styles.heroTitle} className="heroTitle">Compassionate Funeral Services When You Need Them Most</h1>
          <p style={styles.heroSubtitle} className="heroSubtitle">Dignified and respectful funeral arrangements, available 24/7 all over India.</p>
          <div style={styles.heroButtons}>
            <a href="#services" style={{...styles.button, ...styles.buttonPrimary}}>Our Services</a>
            <a href={`tel:${contactInfo.primary.phone}`} style={{...styles.button, ...styles.buttonSecondary}}>Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServicesSection = () => (
  <section id="services" style={styles.section}>
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Our Services</h2>
      <p style={styles.sectionSubtitle}>We provide a complete range of funeral services with the utmost care and respect.</p>
      <div style={styles.servicesGrid}>
        {services.map((service, index) => (
          <div key={index} style={styles.serviceCard}>
            <div style={styles.serviceIcon}>{service.icon}</div>
            <h3 style={styles.serviceTitle}>{service.title}</h3>
            <p style={styles.serviceDescription}>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUsSection = () => (
    <section style={{...styles.section, backgroundColor: '#ffffff'}}>
        <div style={styles.container}>
            <h2 style={styles.sectionTitle}>Why Choose Serenity?</h2>
            <div style={styles.whyChooseUsGrid}>
                <div style={styles.featureCard}>
                    <h3 style={styles.featureTitle}>🕒 24/7 Availability</h3>
                    <p>We are here for you day and night, ready to assist you at a moment's notice.</p>
                </div>
                <div style={styles.featureCard}>
                    <h3 style={styles.featureTitle}>🇮🇳 All India Service</h3>
                    <p>Providing seamless and reliable funeral services across the entire nation.</p>
                </div>
                <div style={styles.featureCard}>
                    <h3 style={styles.featureTitle}>🤝 Experienced Team</h3>
                    <p>Our compassionate staff will guide you with empathy and professionalism.</p>
                </div>
            </div>
        </div>
    </section>
);

const AboutUsSection = () => (
  <section id="about" style={{...styles.section, backgroundColor: '#ffffff'}}>
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>About Serenity Funeral Services</h2>
      <p style={styles.sectionSubtitle}>Guiding families with compassion and dignity through difficult times.</p>
      <div style={styles.aboutContentGrid} className="aboutContentGrid">
        <div style={styles.aboutText}>
          <h3 style={styles.aboutSubheading}>Our Mission</h3>
          <p>To provide families with compassionate, dignified, and respectful funeral services during their time of greatest need. We are committed to easing the burden of arrangements, allowing families to focus on honouring the memory of their loved ones.</p>
          <h3 style={styles.aboutSubheading}>Our Values</h3>
          <ul style={styles.aboutList}>
            <li style={styles.aboutListItem}><strong>Compassion:</strong> We approach every family with empathy, understanding, and kindness.</li>
            <li style={styles.aboutListItem}><strong>Integrity:</strong> We operate with the highest ethical standards, ensuring transparency and trust.</li>
            <li style={styles.aboutListItem}><strong>Respect:</strong> We honor all faiths, traditions, and personal wishes with the utmost respect.</li>
            <li style={styles.aboutListItem}><strong>Professionalism:</strong> Our experienced team is dedicated to providing seamless and reliable service.</li>
          </ul>
        </div>
        <div style={styles.aboutImageContainer}>
            <img src="https://images.unsplash.com/photo-1589156229692-f0436a457ab3?q=80&w=1887&auto=format&fit=crop" alt="Peaceful candle light" style={styles.aboutImage} />
        </div>
      </div>
    </div>
  </section>
);

const PreNeedPlanningSection = () => (
    <section id="pre-need" style={styles.section}>
        <div style={styles.container}>
            <h2 style={styles.sectionTitle}>Pre-need Funeral Planning</h2>
            <p style={styles.sectionSubtitle}>Secure peace of mind for yourself and your loved ones by planning ahead.</p>
            <div style={styles.preNeedContentGrid} className="preNeedContentGrid">
                <div style={styles.preNeedColumn}>
                    <h3 style={styles.preNeedHeading}>Benefits of Planning Ahead</h3>
                    <ul style={styles.preNeedList}>
                        <li style={styles.preNeedListItem}>✔️ Eases the emotional and financial burden on your family.</li>
                        <li style={styles.preNeedListItem}>✔️ Ensures your final wishes are known and respected.</li>
                        <li style={styles.preNeedListItem}>✔️ Locks in today's prices, protecting against inflation.</li>
                        <li style={styles.preNeedListItem}>✔️ Provides ultimate peace of mind knowing everything is arranged.</li>
                    </ul>
                </div>
                <div style={styles.preNeedColumn}>
                    <h3 style={styles.preNeedHeading}>What Pre-planning Involves</h3>
                    <ul style={styles.preNeedList}>
                        <li style={styles.preNeedListItem}>📝 Documenting your preferences for the service (cremation, burial, etc.).</li>
                        <li style={styles.preNeedListItem}>🕊️ Selecting caskets, urns, and other ceremonial items.</li>
                        <li style={styles.preNeedListItem}>💰 Arranging for payment through insurance or a pre-payment plan.</li>
                        <li style={styles.preNeedListItem}>📄 Completing all necessary paperwork in advance with our guidance.</li>
                    </ul>
                </div>
            </div>
             <div style={styles.preNeedCtaContainer}>
                <p style={styles.preNeedCtaText}>Take the first step towards peace of mind. Contact us for a no-obligation consultation.</p>
                <a href="#contact" style={{...styles.button, ...styles.buttonPrimary}}>Discuss Pre-planning</a>
            </div>
        </div>
    </section>
);


const TestimonialsSection = () => (
    <section id="testimonials" style={{...styles.section, backgroundColor: '#ffffff'}}>
        <div style={styles.container}>
            <h2 style={styles.sectionTitle}>Words of Comfort</h2>
            <p style={styles.sectionSubtitle}>Hear from families we have had the privilege to serve.</p>
            <div style={styles.testimonialsGrid}>
                {testimonials.map((testimonial, index) => (
                    <div key={index} style={styles.testimonialCard}>
                        <p style={styles.testimonialQuote}>"{testimonial.quote}"</p>
                        <p style={styles.testimonialAuthor}>- {testimonial.name}, {testimonial.location}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const FAQSection = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" style={styles.section}>
            <div style={styles.container}>
                <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>
                <p style={styles.sectionSubtitle}>Find answers to common questions about our services.</p>
                <div style={styles.faqContainer}>
                    {faqData.map((faq, index) => (
                        <div key={index} style={styles.faqItem}>
                            <button
                                id={`faq-question-${index}`}
                                style={styles.faqQuestion}
                                onClick={() => toggleFAQ(index)}
                                aria-expanded={activeIndex === index}
                                aria-controls={`faq-answer-${index}`}
                            >
                                {faq.question}
                                <span style={styles.faqIcon} aria-hidden="true">{activeIndex === index ? '-' : '+'}</span>
                            </button>
                            {activeIndex === index && (
                                <div
                                    id={`faq-answer-${index}`}
                                    role="region"
                                    aria-labelledby={`faq-question-${index}`}
                                    style={styles.faqAnswer}
                                >
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};


const ContactSection = () => (
  <section id="contact" style={{...styles.section, backgroundColor: '#3a3a3a', color: '#f8f9fa'}}>
    <div style={styles.container}>
      <h2 style={styles.sectionTitle}>Get In Touch</h2>
      <p style={styles.sectionSubtitle}>Contact us anytime for immediate assistance and support.</p>
      <div style={styles.contactGrid}>
        <div style={styles.contactCard}>
          <h3 style={styles.contactName}>{contactInfo.primary.name}</h3>
          <a href={`tel:${contactInfo.primary.phone}`} style={styles.contactDetail} aria-label={`Call ${contactInfo.primary.name} at ${contactInfo.primary.phone}`}>{contactInfo.primary.phone}</a>
        </div>
        <div style={styles.contactCard}>
          <h3 style={styles.contactName}>{contactInfo.secondary.name}</h3>
          <a href={`tel:${contactInfo.secondary.phone}`} style={styles.contactDetail} aria-label={`Call ${contactInfo.secondary.name} at ${contactInfo.secondary.phone}`}>{contactInfo.secondary.phone}</a>
        </div>
        <div style={styles.contactCard}>
          <h3 style={styles.contactName}>Email</h3>
          <a href={`mailto:${contactInfo.email}`} style={styles.contactDetail} aria-label={`Email Serenity Funeral Services at ${contactInfo.email}`}>{contactInfo.email}</a>
        </div>
         <div style={styles.contactCard}>
          <h3 style={styles.contactName}>Office Address</h3>
          <p style={styles.contactDetail}>{contactInfo.address}</p>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={styles.footer}>
    <div style={styles.container}>
      <p>© {new Date().getFullYear()} Serenity Funeral Services. All Rights Reserved.</p>
    </div>
  </footer>
);

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            {isVisible && (
                <button onClick={scrollToTop} style={styles.scrollToTopButton} aria-label="Scroll to top">
                    ↑
                </button>
            )}
        </>
    );
};


// --- Styles ---
const styles: { [key: string]: React.CSSProperties } = {
  app: {
    backgroundColor: '#f8f9fa',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    boxSizing: 'border-box',
  },
  header: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    padding: '15px 0',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    transition: 'background-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  },
  headerScrolled: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    fontFamily: "'Lora', serif",
    color: '#1e3a5f',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  navLink: {
    fontSize: '16px',
    fontWeight: '500',
    color: '#343a40',
    transition: 'color 0.2s',
  },
  callButton: {
    backgroundColor: '#1e3a5f',
    color: '#ffffff',
    padding: '10px 20px',
    borderRadius: '50px',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
  },
  mobileNavToggle: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '10px',
    zIndex: 1002,
    display: 'none', // Hidden by default, shown via media query
    flexDirection: 'column