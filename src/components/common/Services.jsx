import styled from 'styled-components';
import { FaSmile, FaTooth, FaRegHospital, FaTeeth, FaTeethOpen } from 'react-icons/fa';
import { PiToothFill   } from "react-icons/pi";
import { Link } from 'react-router-dom';
import { featuredServices } from '../../data/servicesData';

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=61996263616&text=Quero%20entender%20o%20melhor%20tratamento%20para%20o%20meu%20caso';

const ServicesSection = styled.section`
  padding: 100px 0;
  background-color: var(--secondary-color);
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 0 auto 60px;
`;

const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--text-subtitle-color);
  margin-bottom: 15px;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: var(--primary-color);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionDescription = styled.p`
  margin-bottom: 0;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 22px;
`;

const ServiceCard = styled.article`
  background-color: white;
  border-radius: 9px;
  box-shadow: 0 5px 20px var(--primary-color);
  padding: 24px;
  transition: var(--transition);
  height: 100%;
  max-width: 320px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
`;

const ServiceIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 16px;
  border: 1.5px solid rgba(30, 95, 116, 0.35);
  background-color: rgba(30, 95, 116, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  
  svg {
    color: var(--primary-color);
    font-size: 22px;
  }
`;

const ServiceTitle = styled.h3`
  font-size: 1.12rem;
  margin-bottom: 10px;
  color: var(--primary-color);
`;

const ServiceDescription = styled.p`
  margin-bottom: 14px;
  font-size: 0.95rem;
  line-height: 1.55;
  flex-grow: 1;

  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ServiceLink = styled(Link)`
  display: inline-block;
  color: var(--primary-color);
  font-weight: 600;
  font-size: 0.95rem;
  position: relative;
  padding-bottom: 5px;
  align-self: flex-start;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--secondary-color);
    transition: var(--transition);
  }
  
  &:hover {
    color: var(--secondary-color);
    
    &:after {
      width: 100%;
    }
  }
`;

const ServiceCTA = styled.a`
  margin-top: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 9px 14px;
  font-size: 0.86rem;
  font-weight: 700;
  background: var(--primary-color);
  color: white;
  text-decoration: none;
  transition: var(--transition);

  &:hover {
    background: var(--secondary-color);
    color: white;
    transform: translateY(-2px);
  }
`;

const SectionCTAWrapper = styled.div`
  margin-top: 2rem;
  display: flex;
  justify-content: center;
`;

const SectionCTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 0.85rem 1.3rem;
  margin-top: 5rem;
  font-weight: 700;
  text-decoration: none;
  color: white;
  background: #25d366;
  transition: var(--transition);

  &:hover {
    background: #128c7e;
    color: white;
    transform: translateY(-2px);
  }
`;

const ServiceCategory = styled.span`
  display: inline-block;
  margin-bottom: 0.55rem;
  color: var(--secondary-color);
  font-size: 0.82rem;
  font-weight: 600;
`;

const Services = () => {
  const getServiceIcon = (service) => {
    if (service.slug === 'clareamento-dental' || service.slug === 'clareamento') return FaTeeth;
    if (service.slug === 'lentes-de-contato-dental' || service.slug === 'lentes-de-contato') return FaTeethOpen;
    if (service.slug === 'implantes-dentarios' || service.slug === 'implantes') return PiToothFill  ;
    if (service.categoryId === 'estetica-harmonizacao') return FaSmile;
    if (service.categoryId === 'saude-bucal-tratamentos-clinicos') return FaTooth;

    return FaRegHospital;
  };

  const services = featuredServices.slice(0, 6);

  return (
    <ServicesSection id="servicos">
      <div className="container">
        <SectionHeader>
          <SectionTitle>Tratamentos Odontológicos de Excelência</SectionTitle>
          <SectionDescription>
            Tratamentos planejados para sua dor e seu objetivo, com segurança clínica,
            previsibilidade e acompanhamento próximo em todas as etapas.
          </SectionDescription>
        </SectionHeader>

        <ServicesGrid>
          {services.map((service) => {
            const ServiceIconComponent = getServiceIcon(service);

            return (
            <ServiceCard key={service.id}>
              <ServiceIcon>
                <ServiceIconComponent aria-hidden="true" />
              </ServiceIcon>
              <ServiceCategory>{service.categoryTitle}</ServiceCategory>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.excerpt}</ServiceDescription>
              <ServiceLink to={`/servicos/${service.slug}`}>Saiba mais</ServiceLink>
              <ServiceCTA href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Agendar avaliação
              </ServiceCTA>
            </ServiceCard>
            );
          })}
        </ServicesGrid>

        <SectionCTAWrapper>
          <SectionCTA href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Quero entender o melhor tratamento para meu caso
          </SectionCTA>
        </SectionCTAWrapper>
      </div>
    </ServicesSection>
  );
};

export default Services;
