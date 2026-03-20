import React from 'react';
import styled from 'styled-components';
import { FaInstagram, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPhone, FaTiktok } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import imgLogo from '../../assets/images/logo.png';
import { serviceCategories } from '../../data/servicesData';

const FooterWrapper = styled.footer`
  background-color: var(--primary-color);
  color: white;
  padding: 60px 0 20px;
`;

const FooterCTA = styled.div`
  margin-bottom: 2rem;
  padding: 1rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const FooterCTAText = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
`;

const FooterCTAButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.2rem;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
  color: white;
  background: #25d366;
  transition: var(--transition);

  &:hover {
    background: #128c7e;
    color: white;
    transform: translateY(-2px);
  }
`;

const FooterContent = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const FooterColumn = styled.div`
  flex: 1;
  min-width: 250px;
  margin-bottom: 30px;
  padding: 0 15px;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const FooterLogo = styled.div`
  h3 {
    color: white;
    margin-bottom: 10px;
    font-size: 15px;
  }

  p {
    color: var(--secondary-color);
    margin-bottom: 20px;
  }

  img {
    max-width: 180px;
    margin-bottom: 15px;

    @media (max-width: 768px) {
      max-width: 150px;
    }
    @media (max-width: 576px) {
      max-width: 120px;
    }
    @media (max-width: 480px) {
      max-width: 100px;
    }
  }
`;

const FooterHeading = styled.h4`
  color: white;
  margin-bottom: 20px;
  font-size: 1.2rem;
  position: relative;
  
  &:after {
    content: '';
    display: block;
    width: 40px;
    height: 3px;
    background-color: var(--secondary-color);
    margin-top: 10px;
  }

  @media (max-width: 768px) {
    &:after {
      margin: 10px auto 0;
    }
  }
`;

const FooterLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterLink = styled.li`
  margin-bottom: 10px;
  

  a {
    color: #adb5bd;
    transition: var(--transition);
    display: inline-block;

    &:hover {
      color: var(--secondary-color);
      transform: translateX(5px);
    }
  }
`;

const FooterCategory = styled.li`
  margin-bottom: 14px;
`;

const FooterCategoryLink = styled(Link)`
  color: white;
  font-weight: 700;
  font-size: 0.92rem;
  display: inline-block;
  margin-bottom: 6px;

  &:hover {
    color: var(--secondary-color);
  }
`;

const FooterSubLinks = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FooterSubLink = styled.li`
  margin-bottom: 6px;

  a {
    color: #adb5bd;
    font-size: 0.86rem;
    transition: var(--transition);

    &:hover {
      color: var(--secondary-color);
      transform: translateX(4px);
      display: inline-block;
    }
  }
`;

const ContactItem = styled.div`
  margin-bottom: 15px;
  display: flex;
  align-items: flex-start;

  p {
    color: #adb5bd;
  }

  a {
    color: #adb5bd;}
  
  svg {
    margin-right: 10px;
    color: var(--secondary-color);
    min-width: 16px;
    margin-top: 4px;
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
  
`;

const SocialLinks = styled.div`
  display: flex;
  margin-top: 20px;
  

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  margin-right: 10px;
  transition: var(--transition);

  &:hover {
    background-color: var(--secondary-color);
    transform: translateY(-3px);
    color: white;
  }
`;

const FooterBottom = styled.div`
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.9rem;
`;

const BusinessHours = styled.div`
  margin-top: 15px;
`;

const HoursItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  
  span:last-child {
    color: var(--secondary-color);
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <div className="container">
        <FooterCTA>
          <FooterCTAText>
            Agende sua avaliação e dê o próximo passo com segurança.
          </FooterCTAText>
          <FooterCTAButton
            href="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o"
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </FooterCTAButton>
        </FooterCTA>

        <FooterContent>
          <FooterColumn>
            <FooterLogo>
              <img src={imgLogo} alt="Lounge Odontologia Logo" />
              <h3>Lounge Odontologia</h3>
              <p>Excelência em saúde bucal desde 2019</p>
            </FooterLogo>
            <SocialLinks>
              <SocialLink href="https://www.tiktok.com/@drmurilosalas" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <FaTiktok />
              </SocialLink>
              <SocialLink href="https://instagram.com/loungeodontologia" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </SocialLink>
              <SocialLink href="https://wa.me/5561996263616" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                onClick={() => {
                  if (typeof window.gtag_report_conversion === 'function') {
                    window.gtag_report_conversion("https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20uma%20consulta!");
                  }
                }}
              >
                <FaWhatsapp />
              </SocialLink>
            </SocialLinks>
          </FooterColumn>

          <FooterColumn>
            <FooterHeading>Links Rápidos</FooterHeading>
            <FooterLinks>
              <FooterLink>
                <Link to="/">Início</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/sobre">Sobre Nós</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/servicos">Tratamentos</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/blog">Blog</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/contato">Contato</Link>
              </FooterLink>
              <FooterLink>
                <Link to="/politica-de-privacidade">Política de Privacidade</Link>
              </FooterLink>
            </FooterLinks>
          </FooterColumn>

          <FooterColumn>
            <FooterHeading>Tratamentos</FooterHeading>
            <FooterLinks>
              {serviceCategories.map((category) => (
                <FooterCategory key={category.id}>
                  <FooterCategoryLink to={`/servicos/categoria/${category.id}`}>
                    {category.title}
                  </FooterCategoryLink>
                  <FooterSubLinks>
                    {category.services.map((service) => (
                      <FooterSubLink key={service.id}>
                        <Link to={`/servicos/${service.slug}`}>{service.title}</Link>
                      </FooterSubLink>
                    ))}
                  </FooterSubLinks>
                </FooterCategory>
              ))}
            </FooterLinks>
          </FooterColumn>

          <FooterColumn>
            <FooterHeading>Contato</FooterHeading>
            <ContactItem>
              <FaMapMarkerAlt />
              <div>
                <a href="https://www.waze.com/en/live-map/directions?latlng=-15.839015316472397%2C-48.02730202674866"
                  rel="noopener noreferrer">
                  <p>Av. Pau Brasil, Blvd Norte, 6</p>
                  <p>Salas 1707/1708, Águas Claras</p>
                  <p>Brasília - DF, 71916-500</p>
                </a>
              </div>
            </ContactItem>
            <ContactItem>
              <FaPhone />
              <div>
                <p>
                  <a href="tel:+556196263616">(61) 9.9626-3616
                  </a>
                </p>
              </div>
            </ContactItem>
            <ContactItem>
              <FaEnvelope />
              <div>
                <p>
                  <a href="mailto:contato@loungeodontologia.com.br">contato@loungeodontologia.com.br
                  </a>
                </p>
              </div>
            </ContactItem>

            <BusinessHours>
              <FooterHeading>Horário de Atendimento</FooterHeading>
              <HoursItem>
                <span>Segunda - Sexta:</span>
                <span>8:00 - 18:00</span>
              </HoursItem>
              <HoursItem>
                <span>Sábado:</span>
                <span>8:00 - 13:00</span>
              </HoursItem>
              <HoursItem>
                <span>Domingo:</span>
                <span>Fechado</span>
              </HoursItem>
            </BusinessHours>
          </FooterColumn>
        </FooterContent>

        <FooterBottom>
          <p>&copy; {new Date().getFullYear()} Lounge Odontologia. Todos os direitos reservados.</p>
          <p>Desenvolvido por <span role="img" aria-label="amor"></span> Salas Tech Solutions</p>
        </FooterBottom>
      </div>
    </FooterWrapper>
  );
};

export default Footer;
