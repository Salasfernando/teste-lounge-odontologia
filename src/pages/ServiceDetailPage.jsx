import SEO from '../components/seo/Seo';
import styled from 'styled-components';
import { Link, useParams } from 'react-router-dom';
import imgGeneric from '../assets/images/imgheader_compressed.jpg';
import { getServiceBySlug } from '../data/servicesData';

const PageContainer = styled.div`
  padding: 50px 0 100px;
`;

const PageHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
  background-color: var(--primary-color);
  padding: 60px 0;
  color: white;
`;

const CategoryBadge = styled.span`
  display: inline-block;
  margin-bottom: 1rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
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

const ContentContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;

  
`;

const ServiceImage = styled.div`
  width: min(100%, 420px);
  border-radius: 16px;
  overflow: hidden;
  margin: 0 auto 50px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  @media (max-width: 768px) {
    width: 80%;
  }
`;

const Section = styled.section`
  margin-bottom: 50px;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 20px;
  color: var(--primary-color);
  position: relative;
  padding-bottom: 15px;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 50px;
    height: 3px;
    background-color: var(--secondary-color);
  }
`;

const BenefitsList = styled.ul`
  display: grid;
  gap: 0.85rem;
  padding-left: 1.2rem;
`;

const CtaButton = styled(Link)`
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 15px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  margin-top: 20px;
  
  &:hover {
    background-color: var(--secondary-color);
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const FaqItem = styled.div`
  margin-bottom: 20px;
  border-bottom: 1px solid #e9ecef;
  padding-bottom: 20px;
  
  &:last-child {
    border-bottom: none;
  }
`;

const FaqQuestion = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: var(--primary-color);
`;

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const serviceData = getServiceBySlug(slug);

  const fallbackData = {
    title: 'Tratamento não encontrado',
    description: 'O tratamento solicitado não foi encontrado.',
    image: imgGeneric,
    categoryTitle: 'Lounge Odontologia',
    content: {
      intro: 'Não localizamos informações para este tratamento.',
      benefits: [],
      procedure: 'Revise o link acessado ou navegue pela página de tratamentos para encontrar a especialidade desejada.',
      aftercare: 'Se precisar, nossa equipe pode orientar você pelo contato.',
      faqs: []
    },
    seo: {
      title: 'Tratamento não encontrado | Lounge Odontologia',
      description: 'O tratamento solicitado não foi encontrado na Lounge Odontologia.',
      keywords: 'lounge odontologia, tratamentos odontológicos'
    },
    robots: 'noindex, follow',
    slug: slug || 'tratamento-nao-encontrado'
  };

  const resolvedService = serviceData || fallbackData;

  return (
    <>
      <SEO
        title={resolvedService.seo.title}
        description={resolvedService.seo.description}
        keywords={resolvedService.seo.keywords}
        canonicalUrl={`https://loungeodontologia.com.br/servicos/${resolvedService.slug}`}
        ogImage={resolvedService.image || 'https://loungeodontologia.com.br/assets/implante-Cr8YyJ_V.svg'}
        ogImageAlt={resolvedService.title}
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
        robots={resolvedService.robots}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://loungeodontologia.com.br/' },
              { '@type': 'ListItem', position: 2, name: 'Tratamentos', item: 'https://loungeodontologia.com.br/servicos' },
              { '@type': 'ListItem', position: 3, name: resolvedService.title, item: `https://loungeodontologia.com.br/servicos/${resolvedService.slug}` }
            ]
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            serviceType: resolvedService.title,
            areaServed: { '@type': 'AdministrativeArea', name: 'Brasília - DF' },
            provider: { '@type': 'Organization', name: 'Lounge Odontologia' },
            description: resolvedService.description
          }
        ]}
      />
      <PageHeader>
        <div className="container">
          <CategoryBadge>{resolvedService.categoryTitle}</CategoryBadge>
          <PageTitle>{resolvedService.title}</PageTitle>
          <PageDescription>
            {resolvedService.description}
          </PageDescription>
        </div>
      </PageHeader>

      <PageContainer>
        <ContentContainer>
          <ServiceImage>
            <img
              src={resolvedService.image}
              alt={resolvedService.title}
              loading="lazy"
            />
          </ServiceImage>

          <Section>
            <p>{resolvedService.content.intro}</p>
          </Section>

          <Section>
            <SectionTitle>Benefícios</SectionTitle>
            <BenefitsList>
              {resolvedService.content.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </BenefitsList>
          </Section>

          <Section>
            <SectionTitle>Como funciona o tratamento</SectionTitle>
            <p>{resolvedService.content.procedure}</p>
          </Section>

          <Section>
            <SectionTitle>Cuidados e acompanhamento</SectionTitle>
            <p>{resolvedService.content.aftercare}</p>
          </Section>

          {resolvedService.content.faqs.length > 0 && (
            <Section>
              <SectionTitle>Perguntas Frequentes</SectionTitle>
              {resolvedService.content.faqs.map((faq) => (
                <FaqItem key={faq.question}>
                  <FaqQuestion>{faq.question}</FaqQuestion>
                  <p>{faq.answer}</p>
                </FaqItem>
              ))}
            </Section>
          )}

          <Section style={{ textAlign: 'center' }}>
            <p>
              Se você quer saber se {resolvedService.title.toLowerCase()} faz sentido para o seu caso,
              agende uma avaliação com a nossa equipe.
            </p>
            <CtaButton to="/contato">Agendar consulta</CtaButton>
          </Section>
        </ContentContainer>
      </PageContainer>
    </>
  );
};

export default ServiceDetailPage;
