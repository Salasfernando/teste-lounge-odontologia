import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';
import imgMurilo from '../../assets/images/imgMurilo-removebg.png';

const AboutSection = styled.section`
  padding: 100px 0;
  background-color: var(--light-color);
`;

const AboutContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 40px;
  
  @media (max-width: 992px) {
    flex-direction: column;
  }
`;

const AboutImage = styled.div`
  flex: 1;
  min-width: 300px;
  
  img {
    width: 100%;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }
  
  @media (max-width: 992px) {
    width: 80%;
  }
`;

const AboutContent = styled.div`
  flex: 1;
  min-width: 300px;
`;

const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--secondary-color);
  margin-bottom: 15px;
  position: relative;
  padding-left: 30px;
  
  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 20px;
    height: 2px;
    background-color: var(--secondary-color);
    transform: translateY(-50%);
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: var(--primary-color);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const AboutText = styled.div`
  margin-bottom: 30px;
  
  p {
    margin-bottom: 15px;
    line-height: 1.8;
  }
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 15px;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  
  svg {
    color: var(--success-color);
    margin-right: 10px;
    min-width: 16px;
  }
`;

const AboutButton = styled(Link)`
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  
  &:hover {
    background-color: var(--secondary-color);
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const About = () => {
  return (
    <AboutSection id="sobre">
      <div className="container">
        <AboutContainer>
          <AboutImage>
            <img
              src={imgMurilo}
              alt="Imagem do Dr. Murilo Salas Ferreira"
              loading="lazy"
            />
          </AboutImage>

          <AboutContent>
            <SectionSubtitle>Sobre Nós</SectionSubtitle>
            <SectionTitle>Conheça a Lounge Odontologia</SectionTitle>

            <AboutText>
              <p>
                Dr. Murilo Salas Ferreira, dentista formado em 2008 pela Universidade UNIUBE,
                encontra sua maior motivação na transformação dos sorrisos e na profunda mudança
                que isso proporciona na vida das pessoas.
              </p>
              <p>
                Cada consulta é uma oportunidade de impactar positivamente, espalhando confiança
                e felicidade através da reabilitação do sorriso. Dr. Murilo é expert em reabilitação
                oral com ênfase em estética, especialista em implante, ortodontia e prótese.
              </p>
              <p>
                "Sou apaixonado pela reabilitação oral pois devolve a dignidade, aumenta a autoestima
                e confiança para as pessoas".
              </p>
            </AboutText>

            <FeaturesList>
              <FeatureItem>
                <FaCheck /> <span>Especialista em implante</span>
              </FeatureItem>
              <FeatureItem>
                <FaCheck /> <span>Especialista em próteses</span>
              </FeatureItem>
              <FeatureItem>
                <FaCheck /> <span>Especialista em ortodontia</span>
              </FeatureItem>
              <FeatureItem>
                <FaCheck /> <span>Pós-graduado em cirurgia oral</span>
              </FeatureItem>
              <FeatureItem>
                <FaCheck /> <span>Pós-graduado em dentística</span>
              </FeatureItem>
              <FeatureItem>
                <FaCheck /> <span>MBA em gestão de clínicas</span>
              </FeatureItem>
            </FeaturesList>

            <AboutButton to="/sobre">Saiba mais sobre nós</AboutButton>
          </AboutContent>
        </AboutContainer>
      </div>
    </AboutSection>
  );
};

export default About;
