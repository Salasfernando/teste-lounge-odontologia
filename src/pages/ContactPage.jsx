import React from 'react';
import SEO from '../components/seo/Seo';
import styled from 'styled-components';
import Contact from '../components/common/Contact';

const PageContainer = styled.div`



`;

const PageHeader = styled.div`
  text-align: center;
  background-color: var(--primary-color);
  padding: 100px 0 100px;
  color: white;

  @media (max-width: 576px) {
    padding: 190px  0 100px;
  }

  @media (max-width: 768px) {
    padding: 100px  0 100px;
  }
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
`;

const PageDescription = styled.p`
  max-width: 700px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contato | Lounge Odontologia - Agende sua Consulta em Águas Claras"
        description="Entre em contato com a Lounge Odontologia em Águas Claras. Agende sua consulta, tire dúvidas e conheça nossa clínica odontológica de excelência."
        keywords="sobre lounge odontologia, dentista águas claras, clínica odontológica brasília, dr murilo salas, equipe odontológica"
        canonicalUrl="https://loungeodontologia.com.br/contato"
        ogTitle="Contato | Lounge Odontologia - Agende sua Consulta em Águas Claras"
        ogDescription="Entre em contato com a Lounge Odontologia em Águas Claras. Agende sua consulta, tire dúvidas e conheça nossa clínica odontológica de excelência."
        ogImage="https://loungeodontologia.com.br/assets/logo-CVLNJMeA.png"
        ogUrl="https://loungeodontologia.com.br/contato"
        ogImageAlt="Contato - Lounge Odontologia"
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Lounge Odontologia",
          "image": "https://loungeodontologia.com.br/logo.png",
          "url": "https://loungeodontologia.com.br",
          "telephone": "+55 61 99999-9999",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Águas Claras",
            "addressLocality": "Brasília",
            "addressRegion": "DF",
            "addressCountry": "BR"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": -15.8363,
            "longitude": -48.0254
          },
          "openingHoursSpecification": [{
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
            "opens": "09:00",
            "closes": "18:00"
          }],
          "sameAs": [
            "https://www.instagram.com/",
            "https://www.facebook.com/",
            "https://maps.google.com/"
          ]
        }}
      />
      <PageHeader>
        <div className="container">
          <PageTitle>Entre em Contato</PageTitle>
          <PageDescription>
            Estamos prontos para atender você e responder todas as suas dúvidas.
            Entre em contato conosco pelos canais abaixo.
          </PageDescription>
        </div>
      </PageHeader>

      <PageContainer>
        <Contact />
      </PageContainer>
    </>
  );
};

export default ContactPage;
