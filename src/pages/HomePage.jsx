import React from 'react';
import SEO from '../components/seo/Seo'
import Hero from '../components/common/Hero';
import About from '../components/common/About';
import TrustNumbers from '../components/common/Numbers';
import Services from '../components/common/Services';
import Testimonials from '../components/common/Testimonials';
import Blog from '../components/common/Blog';
import Contact from '../components/common/Contact';
import CommercialFaq from '../components/common/CommercialFaq';

const HomePage = () => {
  return (
    <>
      <SEO
        title="Lounge Odontologia - Agende Sua Avaliação Odontológica"
        description="Agende sua avaliação odontológica na Lounge Odontologia. Atendimento humanizado, estrutura moderna e plano de tratamento personalizado para seu sorriso."
        keywords="odontologia águas claras, lounge odontologia, saúde bucal, lentes de contato dental, implantes dentários, alinhadores dentais, clínica odontológica águas claras, dentista águas claras, dentista brasília"
        canonicalUrl="https://loungeodontologia.com.br"
        ogTitle="Lounge Odontologia - Agende Sua Avaliação Odontológica"
        ogDescription="Avalie seu sorriso com equipe experiente, atendimento humanizado e orientação clara para iniciar o tratamento ideal com segurança."
        ogImage="https://loungeodontologia.com.br/assets/logo-CVLNJMeA.png"
        ogImageAlt="Logo da Lounge Odontologia"
        ogUrl="https://loungeodontologia.com.br"
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Lounge Odontologia",
            "url": "https://loungeodontologia.com.br",
            "logo": "https://loungeodontologia.com.br/logo.png"
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Lounge Odontologia",
            "url": "https://loungeodontologia.com.br",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://loungeodontologia.com.br/busca?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }
        ]}
      />
      <Hero />
      <About />
      <TrustNumbers />
      <Services />
      <Testimonials />
      <Contact />
      <CommercialFaq />
      <Blog />
    </>
  );
};

export default HomePage;
