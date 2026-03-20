import SEO from '../components/seo/Seo';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { allServices, serviceCategories } from '../data/servicesData';

const PageContainer = styled.div`
  padding: 50px 0 100px;

  @media (max-width: 576px) {
    padding: 0  0 100px;

  }

  @media (max-width: 768px) {
    padding: 10px 20px 100px;
    margin: 0 auto;
    width: 90%;
  }
`;

const PageHeader = styled.div`
  text-align: center;
  background-color: var(--primary-color);
  padding: 100px 0 90px;
  color: white;

  @media (max-width: 576px) {
    padding: 100px 0 90px;
  }
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: white;
`;

const PageDescription = styled.p`
  max-width: 760px;
  margin: 0 auto;
  font-size: 1.1rem;
`;

const PageHighlight = styled.p`
  margin: 1.5rem auto 0;
  max-width: 760px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 600;
`;

const CategorySection = styled.section`
  margin-top: 70px;

  &:first-child {
    margin-top: 0;
  }
`;

const CategoryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 1rem;
  margin-bottom: 1.75rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(45, 49, 66, 0.12);

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: start;
  }
`;

const CategoryTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 0.4rem;
  color: var(--primary-color);
`;

const CategoryTitleLink = styled(Link)`
  color: inherit;

  &:hover {
    color: var(--secondary-color);
  }
`;

const CategoryDescription = styled.p`
  max-width: 780px;
  margin: 0;
`;

const CategoryCount = styled.span`
  white-space: nowrap;
  font-weight: 700;
  color: var(--secondary-color);
`;

const CategoryActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const CategoryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: rgba(181, 127, 79, 0.12);
  color: var(--secondary-color);
  font-weight: 700;
  font-size: 0.86rem;

  &:hover {
    background: rgba(181, 127, 79, 0.2);
  }
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 22px;
  
  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.article`
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: var(--transition);
  height: 100%;
  max-width: 320px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.12);
    
    .service-image img {
      transform: scale(1.08);
    }
  }
`;

const ServiceImage = styled.div`
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: #f3f2ef;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  @media (max-width: 768px) {
    aspect-ratio: 3 / 4;
  }
`;

const ServiceContent = styled.div`
  padding: 18px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const ServiceTitle = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 10px;
  
  a {
    color: var(--primary-color);
    transition: var(--transition);
    
    &:hover {
      color: var(--secondary-color);
    }
  }
`;

const ServiceExcerpt = styled.p`
  margin-bottom: 14px;
  font-size: 0.95rem;
  line-height: 1.55;
  flex-grow: 1;

  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ReadMoreLink = styled(Link)`
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 8px 16px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: var(--transition);
  font-family: var(--font-primary);
  align-self: flex-start;
  
  &:hover {
    background-color: var(--secondary-color);
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
`;

const ServicesPage = () => {
  return (
    <>
      <SEO
        title="Tratamentos | Lounge Odontologia - Especialidades em Águas Claras"
        description="Conheça todos os tratamentos da Lounge Odontologia, organizados por categoria: estética, saúde bucal, reabilitação oral, urgência e cirurgias."
        keywords="tratamentos odontológicos, odontologia estética, implantes dentários, clareamento dental, ortodontia, emergência odontológica, dentista águas claras"
        canonicalUrl="https://loungeodontologia.com.br/servicos"
        ogImage="https://loungeodontologia.com.br/assets/implante-Cr8YyJ_V.svg"
        ogImageAlt="Tratamentos da Lounge Odontologia"
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://loungeodontologia.com.br/' },
            { '@type': 'ListItem', position: 2, name: 'Tratamentos', item: 'https://loungeodontologia.com.br/servicos' }
          ]
        }}
      />
      <PageHeader>
        <div className="container">
          <PageTitle>Tratamentos</PageTitle>
          <PageDescription>
            Organizamos nossas especialidades por categoria para facilitar sua navegação e ajudar
            você a encontrar o tratamento mais adequado para o seu objetivo estético, clínico ou reabilitador.
          </PageDescription>
          <PageHighlight>
            {allServices.length} tratamentos disponíveis em {serviceCategories.length} categorias principais.
          </PageHighlight>
        </div>
      </PageHeader>

      <PageContainer>
        <div className="container">
          {serviceCategories.map((category) => (
            <CategorySection key={category.id} id={category.id}>
              <CategoryHeader>
                <div>
                  <CategoryTitle>
                    <CategoryTitleLink to={`/servicos/categoria/${category.id}`}>
                      {category.title}
                    </CategoryTitleLink>
                  </CategoryTitle>
                  <CategoryDescription>{category.description}</CategoryDescription>
                </div>
                <CategoryActions>
                  <CategoryCount>{category.services.length} opções</CategoryCount>
                  <CategoryLink to={`/servicos/categoria/${category.id}`}>Abrir categoria</CategoryLink>
                </CategoryActions>
              </CategoryHeader>

              <ServicesGrid>
                {category.services.map((service) => (
                  <ServiceCard key={service.id}>
                    <ServiceImage className="service-image">
                      <img src={service.image} alt={service.title} loading="lazy" />
                    </ServiceImage>
                    <ServiceContent>
                      <ServiceTitle>
                        <Link to={`/servicos/${service.slug}`}>{service.title}</Link>
                      </ServiceTitle>
                      <ServiceExcerpt>{service.excerpt}</ServiceExcerpt>
                      <ReadMoreLink to={`/servicos/${service.slug}`}>Saiba mais</ReadMoreLink>
                    </ServiceContent>
                  </ServiceCard>
                ))}
              </ServicesGrid>
            </CategorySection>
          ))}
        </div>
      </PageContainer>
    </>
  );
};

export default ServicesPage;
