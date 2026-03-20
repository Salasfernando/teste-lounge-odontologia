import SEO from '../components/seo/Seo';
import styled from 'styled-components';
import { Link, useParams } from 'react-router-dom';
import imgGeneric from '../assets/images/imgheader_compressed.jpg';
import { getCategoryById } from '../data/servicesData';

const PageContainer = styled.div`
  padding: 40px 0 100px;

  @media (max-width: 768px) {
    padding: 25px 0 90px;
  }
`;

const PageHeader = styled.div`
  text-align: center;
  background-color: var(--primary-color);
  padding: 90px 0 80px;
  color: white;
`;

const BreadcrumbLink = styled(Link)`
  display: inline-block;
  margin-bottom: 1rem;
  color: rgba(255, 255, 255, 0.82);
  font-weight: 600;

  &:hover {
    color: white;
  }
`;

const PageTitle = styled.h1`
  font-size: 2.4rem;
  margin-bottom: 16px;
  color: white;
`;

const PageDescription = styled.p`
  max-width: 780px;
  margin: 0 auto;
  font-size: 1.05rem;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 26px;
`;

const ServiceCard = styled.article`
  background-color: white;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.07);
  overflow: hidden;
  transition: var(--transition);
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.12);

    .service-image img {
      transform: scale(1.06);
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
`;

const ServiceContent = styled.div`
  padding: 22px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const ServiceTitle = styled.h2`
  font-size: 1.35rem;
  margin-bottom: 14px;

  a {
    color: var(--primary-color);
    transition: var(--transition);

    &:hover {
      color: var(--secondary-color);
    }
  }
`;

const ServiceExcerpt = styled.p`
  margin-bottom: 20px;
  flex-grow: 1;
`;

const ReadMoreLink = styled(Link)`
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 10px 18px;
  border-radius: 40px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  align-self: flex-start;

  &:hover {
    background-color: var(--secondary-color);
    color: white;
    transform: translateY(-2px);
  }
`;

const EmptyState = styled.div`
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
`;

const ServiceCategoryPage = () => {
  const { categoryId } = useParams();
  const category = getCategoryById(categoryId);

  if (!category) {
    return (
      <>
        <SEO
          title="Categoria não encontrada | Lounge Odontologia"
          description="A categoria de tratamento solicitada não foi encontrada."
          robots="noindex, follow"
        />
        <PageHeader>
          <div className="container">
            <PageTitle>Categoria não encontrada</PageTitle>
            <PageDescription>
              Não encontramos essa categoria. Você pode ver todas as opções em tratamentos.
            </PageDescription>
          </div>
        </PageHeader>
        <PageContainer>
          <div className="container">
            <EmptyState>
              <p>A categoria solicitada não existe ou foi alterada.</p>
              <ReadMoreLink to="/servicos">Ver todos os tratamentos</ReadMoreLink>
            </EmptyState>
          </div>
        </PageContainer>
      </>
    );
  }

  const firstImage = category.services[0]?.image || imgGeneric;

  return (
    <>
      <SEO
        title={`${category.title} | Lounge Odontologia - Águas Claras`}
        description={category.description}
        keywords={`${category.title}, tratamentos odontológicos, lounge odontologia, águas claras`}
        canonicalUrl={`https://loungeodontologia.com.br/servicos/categoria/${category.id}`}
        ogImage={firstImage}
        ogImageAlt={category.title}
      />

      <PageHeader>
        <div className="container">
          <BreadcrumbLink to="/servicos">Todos os tratamentos</BreadcrumbLink>
          <PageTitle>{category.title}</PageTitle>
          <PageDescription>{category.description}</PageDescription>
        </div>
      </PageHeader>

      <PageContainer>
        <div className="container">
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
        </div>
      </PageContainer>
    </>
  );
};

export default ServiceCategoryPage;