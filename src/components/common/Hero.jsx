import React from 'react';
import styled from 'styled-components';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import imgHeader from '../../assets/images/imgheader.jpg';

const HeroSection = styled.section`
  width: 100%;
  margin-top: -100px;
  height: 100vh;
  min-height: 800px;
  position: relative;
  display: flex;
  align-items: center;
  background: linear-gradient(rgba(30, 95, 116, 0.5), rgba(30, 95, 116, 0.2)), 
              url(${imgHeader}) no-repeat center center/cover;
  color: white;
  
  @media (max-width: 1024px) {
    background: 
      linear-gradient(rgba(30, 95, 116, 0.5), rgba(30, 95, 116, 0.2)), 
      url(${imgHeader}) no-repeat center left/cover;
    min-height: 500px;

    
    
  }
  @media (max-width: 576px) {
    background: linear-gradient(rgba(30, 95, 116, 0.5), rgba(30, 95, 116, 0.2)),
                url(${imgHeader}) no-repeat center left/cover;
              
  }
`;

const HeroContent = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  padding: 0 20px;
`;

const HeroSubtitle = styled.h2`
  font-size: 1.5rem;
  color: #f9ca91;
  margin-bottom: 10px;
  font-weight: 500;
  opacity: 0; 
  transform: translateY(20px);
  animation: aparecerSuave 1s ease-in-out forwards;

@keyframes aparecerSuave {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  margin-bottom: 20px;
  color: white;
  line-height: 1.2;
  opacity: 0; 
  transform: translateY(20px);
  animation: aparecerSuave 1s ease-in-out forwards;

@keyframes aparecerSuave {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
  
  @media (max-width: 576px) {
    font-size: 2rem;
  }
`;

const HeroDescription = styled.p`
  font-size: 1.2rem;
  margin-bottom: 30px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  opacity: 0; 
  transform: translateY(20px);
  animation: aparecerLeft 2s ease-in-out forwards;

@keyframes aparecerLeft {
  0% { opacity: 0; transform: translateX(90px); }
  100% { opacity: 1; transform: translateX(0); }
}

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const HeroTrustList = styled.ul`
  list-style: none;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px 18px;
  margin: 0 0 28px;
  padding: 0;
`;

const HeroTrustItem = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.92rem;
  font-weight: 500;

  svg {
    color: #f9ca91;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  
  @media (max-width: 576px) {
    flex-direction: column;
    align-items: center;
  }
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  min-height: 54px;
  background-color: #25D366;
  color: white;
  padding: 15px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  align-items: center;
  justify-content: center;
  animation: pulsar .8s infinite alternate;

@keyframes pulsar {
  0% { transform: scale(1); }
  100% { transform: scale(1.05); }
}
  
  svg {
    margin-left: 8px;
    transition: transform 0.3s ease;
  }
  
  &:hover {
    background-color: #128C7E;
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    
    svg {
      transform: translateX(5px);
    }
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  min-height: 54px;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  color: white;
  padding: 14px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  border: 2px solid white;
  
  &:hover {
    background-color: white;
    color: var(--primary-color);
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const Hero = () => {
  return (
    <HeroSection id="inicio">
      <HeroContent>
        <HeroSubtitle>Avaliação odontológica em Águas Claras</HeroSubtitle>
        <HeroTitle>Excelência em saúde bucal</HeroTitle>
        <HeroDescription>
          Transformamos sorrisos e vidas com atendimento personalizado, tecnologia de ponta e profissionais altamente qualificados. Conheça nossa clínica em Águas Claras.
        </HeroDescription>
        <HeroTrustList>
          <HeroTrustItem>
            <FaCheckCircle /> Equipe experiente
          </HeroTrustItem>
          <HeroTrustItem>
            <FaCheckCircle /> Atendimento humanizado
          </HeroTrustItem>
          <HeroTrustItem>
            <FaCheckCircle /> Localização fácil em Águas Claras
          </HeroTrustItem>
        </HeroTrustList>
        <ButtonGroup>
          <PrimaryButton to="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o!" target="_blank" rel="noopener noreferrer" aria-label="Agendar avaliação pelo WhatsApp"
            onClick={() => {
              if (typeof window.gtag_report_conversion === 'function') {
                window.gtag_report_conversion("https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o!");
              }
            }}
          >
            Agendar avaliação <FaArrowRight />
          </PrimaryButton>
          <SecondaryButton to="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20falar%20com%20a%20Lounge%20Odontologia" target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </SecondaryButton>
        </ButtonGroup>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
