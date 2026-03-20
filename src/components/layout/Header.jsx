import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import {
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaSmile,
  FaTooth,
  FaRegHospital,
  FaFirstAid,
  FaStar
} from 'react-icons/fa';
import imgLogo from '../../assets/images/logo.png';
import { serviceCategories } from '../../data/servicesData';

const HeaderWrapper = styled.header`
  background-color: var(--light-color);
  box-shadow: 0 0.2rem 1rem rgba(0, 0, 0, 0.1);
  position: relative;
  width: 100%;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 1.5rem 2rem;

  @media (max-width: 768px) {
    padding: 1rem 1rem 0;
    align-items: center;
  }

  @media (max-width: 576px) {
    flex-wrap: wrap;
    justify-content: space-between;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;

  img {
    height: 90px;
    margin-right: 1.5rem;
  }

  @media (max-width: 768px) {
    margin-bottom: 1.5rem;

    img {
      height: 5rem;
    }
  }
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
`;

const LogoText = styled.div`
  h1 {
    font-size: 1.5rem;
    margin-bottom: 0;
    color: var(--primary-color);
  }

  span {
    font-size: 0.9rem;
    color: var(--secondary-color);
  }

  @media (max-width: 1100px) {
    h1 {
      display: none;
    }
  }

  @media (max-width: 576px) {
    h1 {
      display: block;
    }
  }
`;

const Nav = styled.nav`
  ul {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
    align-items: center;
  }

  @media (max-width: 768px) {
    width: 100%;

    ul {
      justify-content: center;
      flex-wrap: wrap;
    }
  }
`;

const BurgerIcon = styled.button`
  display: none;
  font-size: 1.5rem;
  color: var(--primary-color);
  cursor: pointer;
  background: transparent;
  border: 0;

  @media (max-width: 576px) {
    display: block;
    margin-left: auto;
    margin-right: 1rem;
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    z-index: 1001;
    padding: 0.5rem;
    border-radius: 50%;
    transition: background-color 0.3s ease;
  }
`;

const MobileMenu = styled.div`
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background-color: var(--primary-color);
  padding: 1rem 0;
  z-index: 999;
  margin: 0 10px;

  ul {
    list-style: none;
    padding: 0;
    margin: 0 30px;
    text-align: center;
  }

  @media (min-width: 577px) {
    display: none;
  }
`;

const MobileMenuItem = styled.li`
  margin: 0.5rem 0;
  border: solid 1px var(--secondary-color);
`;

const MobileMenuLink = styled(Link)`
  display: block;
  color: white;
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 500;
  padding: 0.9rem 1rem;

  &:hover {
    color: var(--secondary-color);
  }
`;

const MobileTreatmentsHeader = styled.div`
  display: flex;
  align-items: stretch;
`;

const MobileTreatmentsLink = styled(MobileMenuLink)`
  flex: 1;
  text-align: left;
`;

const MobileSubmenuToggle = styled.button`
  width: 56px;
  border: 0;
  border-left: 1px solid rgba(255, 255, 255, 0.15);
  background: transparent;
  color: white;
  cursor: pointer;

  svg {
    transform: rotate(${({ $isOpen }) => ($isOpen ? '180deg' : '0deg')});
    transition: transform 0.3s ease;
  }
`;

const MobileTreatmentsContent = styled.div`
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  padding: 0 1rem 1rem;
  text-align: left;
`;

const MobileCategoryBlock = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding-top: 0.9rem;
  margin-top: 0.9rem;
`;

const MobileCategoryTitle = styled.p`
  margin: 0 0 0.65rem;
  color: var(--secondary-color);
  font-size: 0.95rem;
  font-weight: 700;
`;

const MobileSubLink = styled(Link)`
  display: block;
  padding: 0.45rem 0;
  color: white;
  text-decoration: none;
  font-size: 0.98rem;

  &:hover {
    color: var(--secondary-color);
  }
`;

const NavItem = styled.li`
  margin: 0 1.2rem;

  @media (max-width: 576px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  font-weight: 500;
  padding: 5px 0;
  position: relative;
  font-family: var(--font-primary);

  &:after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 0;
    background-color: var(--secondary-color);
    transition: var(--transition);
  }

  &:hover:after,
  &.active:after {
    width: 100%;
  }
`;

const DropdownChevron = styled.span`
  display: inline-flex;
  align-items: center;
  margin-left: 0.45rem;
  font-size: 0.75rem;
  color: var(--primary-color);
  transition: transform 0.3s ease;
`;

const DropdownPanel = styled.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  width: min(860px, calc(100vw - 4rem));
  padding-top: 0.75rem;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease;

  @media (max-width: 1200px) and (min-width: 901px) {
    width: min(640px, calc(100vw - 4rem));
  }

  @media (max-width: 900px) {
    rigth: -50%;
    transform: translateY(10px);
    width: min(500px, calc(100vw - 2rem));
  }
`;

const DropdownCard = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.16);
  padding: 1rem;
`;

const DropdownTopLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  margin-bottom: 0.9rem;
  color: var(--secondary-color);
  font-weight: 700;
  font-size: 0.95rem;
`;

const DropdownGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem 1rem;

  @media (max-width: 1200px) and (min-width: 901px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const DropdownColumn = styled.div`
  padding: 0.8rem;
  border-radius: 12px;
  background: rgba(244, 241, 234, 0.75);
`;

const DropdownCategoryTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
`;

const DropdownCategoryMain = styled.div`
  display: flex;
  align-items: center;
  gap: 0.45rem;
`;

const DropdownCategoryIcon = styled.span`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  background: var(--primary-color);
  font-size: 0.74rem;
`;

const DropdownCategoryCount = styled.span`
  font-size: 0.74rem;
  font-weight: 700;
  color: rgba(45, 49, 66, 0.6);
`;

const DropdownCategoryLink = styled(Link)`
  display: inline-block;
  margin-bottom: 0;
  color: var(--primary-color);
  font-size: 0.96rem;
  font-weight: 700;
`;

const DropdownCategoryDescription = styled.p`
  margin: 0.45rem 0 0.65rem;
  color: var(--dark-color);
  font-size: 0.82rem;
  line-height: 1.45;
`;

const DropdownHighlights = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.55rem;
`;

const DropdownHighlight = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  background: rgba(181, 127, 79, 0.12);
  color: var(--secondary-color);
  font-size: 0.73rem;
  font-weight: 700;

  &:hover {
    background: rgba(181, 127, 79, 0.2);
  }
`;

const DropdownLinks = styled.div`
  display: grid;
  gap: 0.35rem;
`;

const DropdownServiceLink = styled(Link)`
  color: var(--dark-color);
  font-size: 0.85rem;
  line-height: 1.4;

  &:hover {
    color: var(--secondary-color);
  }
`;

const DropdownNavItem = styled(NavItem)`
  position: relative;

  &:hover ${DropdownPanel},
  &:focus-within ${DropdownPanel} {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateX(-50%) translateY(0);
  }

  &:hover ${DropdownChevron},
  &:focus-within ${DropdownChevron} {
    transform: rotate(180deg);
  }
`;

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
`;

const ContactItem = styled.a`
  display: flex;
  align-items: center;
  margin-right: 20px;
  font-size: 0.9rem;
  color: var(--dark-color);
  transition: var(--transition);

  svg {
    margin-right: 5px;
    color: var(--primary-color);
  }

  &:hover {
    color: var(--secondary-color);
    transform: translateY(-2px);
  }

  @media (max-width: 992px) {
    display: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const WhatsAppButton = styled.a`
  display: flex;
  align-items: center;
  background-color: #25d366;
  color: white;
  padding: 8px 15px;
  border-radius: 30px;
  margin-left: 20px;
  font-weight: 500;
  transition: var(--transition);
  animation: pulse 1s infinite;

  svg {
    margin-right: 5px;
  }

  &:hover {
    background-color: #128c7e;
    color: white;
    transform: translateY(-2px);
    animation: pulsar 0.8s infinite alternate;
  }

  @media (max-width: 768px) {
    margin: 10px 0 0;
    padding: 6px 12px;
    font-size: 0.9rem;
  }

  @media (max-width: 576px) {
    display: none;
  }
`;

const SkipLink = styled.a`
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--primary-color);
  color: white;
  padding: 8px;
  z-index: 100;
  transition: top 0.3s;

  &:focus {
    top: 0;
  }
`;

const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setMobileTreatmentsOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => {
    setMenuOpen((current) => !current);
  };

  const toggleMobileTreatments = () => {
    setMobileTreatmentsOpen((current) => !current);
  };

  const categoryIcons = {
    'estetica-harmonizacao': FaSmile,
    'saude-bucal-tratamentos-clinicos': FaTooth,
    'reabilitacao-oral': FaRegHospital,
    'urgencia-cirurgias': FaFirstAid
  };

  return (
    <>
      <SkipLink href="#main-content">Pular para o conteúdo</SkipLink>
      <HeaderWrapper>
        <HeaderContainer>
          <Logo>
            <LogoLink to="/">
              <img src={imgLogo} alt="Lounge Odontologia Logo" />
              <LogoText>
                <h1>
                  Lounge <br /> Odontologia
                </h1>
              </LogoText>
            </LogoLink>
          </Logo>

          <BurgerIcon type="button" onClick={toggleMenu} aria-label="Abrir menu principal">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </BurgerIcon>

          <Nav aria-label="Navegação principal">
            <ul>
              <NavItem>
                <NavLink to="/">Início</NavLink>
              </NavItem>
              <DropdownNavItem>
                <NavLink to="/servicos">
                  Tratamentos
                  <DropdownChevron>
                    <FaChevronDown />
                  </DropdownChevron>
                </NavLink>
                <DropdownPanel>
                  <DropdownCard>
                    <DropdownTopLink to="/servicos">Ver todos os tratamentos</DropdownTopLink>
                    <DropdownGrid>
                      {serviceCategories.map((category) => (
                        <DropdownColumn key={category.id}>
                          <DropdownCategoryTop>
                            <DropdownCategoryMain>
                              <DropdownCategoryIcon>
                                {(() => {
                                  const CategoryIcon = categoryIcons[category.id] || FaTooth;
                                  return <CategoryIcon />;
                                })()}
                              </DropdownCategoryIcon>
                              <DropdownCategoryLink to={`/servicos/categoria/${category.id}`}>
                                {category.title}
                              </DropdownCategoryLink>
                            </DropdownCategoryMain>
                            <DropdownCategoryCount>{category.services.length} opções</DropdownCategoryCount>
                          </DropdownCategoryTop>
                          <DropdownCategoryDescription>{category.description}</DropdownCategoryDescription>
                          <DropdownHighlights>
                            {category.services
                              .filter((service) => service.featured)
                              .slice(0, 2)
                              .map((service) => (
                                <DropdownHighlight key={service.id} to={`/servicos/${service.slug}`}>
                                  <FaStar /> {service.title}
                                </DropdownHighlight>
                              ))}
                          </DropdownHighlights>
                          <DropdownLinks>
                            {category.services.map((service) => (
                              <DropdownServiceLink key={service.id} to={`/servicos/${service.slug}`}>
                                {service.title}
                              </DropdownServiceLink>
                            ))}
                          </DropdownLinks>
                        </DropdownColumn>
                      ))}
                    </DropdownGrid>
                  </DropdownCard>
                </DropdownPanel>
              </DropdownNavItem>
                <NavItem>
                <NavLink to="/blog">Blog</NavLink>
              </NavItem>
              <NavItem>
                <NavLink to="/sobre">Sobre</NavLink>
              </NavItem>
            </ul>
          </Nav>

          <MobileMenu $isOpen={menuOpen}>
            <ul>
              <MobileMenuItem>
                <MobileMenuLink to="/">Início</MobileMenuLink>
              </MobileMenuItem>
              <MobileMenuItem>
                <MobileMenuLink to="/agendar-avaliacao">Agendar avaliação</MobileMenuLink>
              </MobileMenuItem>
              <MobileMenuItem>
                <MobileTreatmentsHeader>
                  <MobileTreatmentsLink to="/servicos">Tratamentos</MobileTreatmentsLink>
                  <MobileSubmenuToggle
                    type="button"
                    onClick={toggleMobileTreatments}
                    $isOpen={mobileTreatmentsOpen}
                    aria-label="Expandir tratamentos"
                  >
                    <FaChevronDown />
                  </MobileSubmenuToggle>
                </MobileTreatmentsHeader>
                <MobileTreatmentsContent $isOpen={mobileTreatmentsOpen}>
                  {serviceCategories.map((category) => (
                    <MobileCategoryBlock key={category.id}>
                      <MobileCategoryTitle>
                        <MobileSubLink to={`/servicos/categoria/${category.id}`}>{category.title}</MobileSubLink>
                      </MobileCategoryTitle>
                      {category.services.map((service) => (
                        <MobileSubLink key={service.id} to={`/servicos/${service.slug}`}>
                          {service.title}
                        </MobileSubLink>
                      ))}
                    </MobileCategoryBlock>
                  ))}
                </MobileTreatmentsContent>
              </MobileMenuItem>
              <MobileMenuItem>
                <MobileMenuLink to="/blog">Blog</MobileMenuLink>
              </MobileMenuItem>
              <MobileMenuItem>
                <MobileMenuLink to="/sobre">Sobre</MobileMenuLink>
              </MobileMenuItem>
            </ul>
          </MobileMenu>

          <ContactInfo>
            <ContactItem href="tel:+556196263616" aria-label="Telefone">
              <FaPhone /> (61) 9.9626-3616
            </ContactItem>
            <ContactItem
              href="https://www.waze.com/en/live-map/directions?latlng=-15.839015316472397%2C-48.02730202674866"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Endereço"
            >
              <FaMapMarkerAlt /> Águas Claras
            </ContactItem>
            <WhatsAppButton
              href="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20uma%20consulta!"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              onClick={() => {
                if (typeof window.gtag_report_conversion === 'function') {
                  window.gtag_report_conversion(
                    'https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20uma%20consulta!'
                  );
                }
              }}
            >
              <FaWhatsapp /> Agendar avaliação
            </WhatsAppButton>
          </ContactInfo>
        </HeaderContainer>
      </HeaderWrapper>
    </>
  );
};

export default Header;