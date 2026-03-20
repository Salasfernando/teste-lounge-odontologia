import React from 'react';
import SEO from '../components/seo/Seo';
import styled from 'styled-components';

const PageContainer = styled.div`
  padding: 75px 0 100px;

  @media (max-width: 576px) {
    padding: 100px 20px;
  }

  @media (max-width: 768px) {
    padding: 30px 0 20px;
    margin: 0 auto;
    width: 76%;
  }
`;

const PageHeader = styled.div`
  text-align: center;
  background-color: var(--primary-color);
  padding: 100px 0 100px;
  color: white;

  @media (max-width: 576px) {
    padding: 100px 0px 90px;
  }

  @media (max-width: 768px) {
    padding: 100px 30px 100px;
    margin: 0 auto;
    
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

const ContentContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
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

const AboutPage = () => {
  return (
    <>
    <SEO
        title="Sobre Nós | Lounge Odontologia - Clínica Odontológica em Águas Claras"
        description="Conheça a história da Lounge Odontologia e nossa equipe de profissionais dedicados a oferecer o melhor tratamento odontológico em Águas Claras, Brasília."
        keywords="sobre lounge odontologia, dentista águas claras, clínica odontológica brasília, dr murilo salas, equipe odontológica"
        canonicalUrl="https://loungeodontologia.com.br/sobre"
        ogImage="https://loungeodontologia.com.br/assets/logo-CVLNJMeA.png"
        ogImageAlt="Sobre a Lounge Odontologia"
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
      />

      <PageHeader>
        <div className="container">
          <PageTitle>Sobre a Lounge Odontologia</PageTitle>
          <PageDescription>
            Conheça nossa história, valores e o  profissional dedicado a transformar sorrisos e vidas.
          </PageDescription>
        </div>
      </PageHeader>

      <PageContainer>
        <ContentContainer>
          <Section>
            <SectionTitle>Nossa História</SectionTitle>
            <p>
              A Lounge Odontologia nasceu do sonho do Dr. Murilo Salas Ferreira de criar um espaço onde a
              odontologia de excelência pudesse ser praticada com foco total no bem-estar e satisfação dos
              pacientes. Fundada em 2019, nossa clínica rapidamente se estabeleceu como referência em
              tratamentos odontológicos de alta qualidade em Águas Claras e região.
            </p>
            <p>
              Ao longo dos anos, investimos constantemente em tecnologia de ponta, aprimoramento técnico
              e humanização do atendimento, sempre com o objetivo de proporcionar a melhor experiência
              possível aos nossos pacientes.
            </p>
          </Section>

          <Section>
            <SectionTitle>Nossa Missão</SectionTitle>

            <p>
              Transformar sorrisos e vidas por meio de tratamentos odontológicos de excelência, promovendo saúde, bem-estar e autoestima. Nosso compromisso é valorizar a imagem pessoal de cada paciente, com um atendimento humanizado e profissional, que une tecnologia de ponta e dedicação para superar expectativas.
            </p>
          </Section>

          <Section>
            <SectionTitle>Nossa Visão</SectionTitle>
            <p>
              Ser reconhecida como a clínica odontológica de referência em Brasília, destacando-se
              pela excelência técnica, atendimento humanizado e resultados que superam as expectativas
              dos pacientes.
            </p>
          </Section>

          <Section>
            <SectionTitle>Nossos Valores</SectionTitle>
            <ul>
              <li><strong>Excelência:</strong> Buscamos a perfeição em cada procedimento realizado.</li>
              <li><strong>Ética:</strong> Atuamos com transparência e respeito em todas as relações.</li>
              <li><strong>Inovação:</strong> Investimos constantemente em tecnologia e técnicas avançadas.</li>
              <li><strong>Humanização:</strong> Tratamos cada paciente de forma única e personalizada.</li>
              <li><strong>Compromisso:</strong> Assumimos a responsabilidade pela saúde bucal e satisfação dos nossos pacientes.</li>
            </ul>
          </Section>

          <Section>
            <SectionTitle>Conheça o Dr. Murilo Salas</SectionTitle>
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
              Sua formação inclui:
            </p>
            <ul>
              <li>Especialização em Implantodontia</li>
              <li>Especialização em Prótese Dentária</li>
              <li>Especialização em Ortodontia</li>
              <li>Pós-graduação em Cirurgia Oral</li>
              <li>Pós-graduação em Dentística</li>
              <li>MBA em Gestão de Clínicas Odontológicas</li>
            </ul>
            <p>
              "Sou apaixonado pela reabilitação oral pois devolve a dignidade, aumenta a autoestima
              e confiança para as pessoas".
            </p>
          </Section>

          <Section>
            <SectionTitle>Nossa Estrutura</SectionTitle>
            <p>
              A Lounge Odontologia não é apenas uma clínica. É um espaço de transformação, onde a estética, a tecnologia e o cuidado humano se encontram para revelar o melhor de cada sorriso.
            </p>
            <p>
              Cada detalhe da estrutura foi pensado para proporcionar uma experiência sensorial de acolhimento, exclusividade e confiança. Desde a recepção até a sala clínica, o ambiente reflete sofisticação, calma e excelência.
            </p>
            <p>
              Um espaço elegante, silencioso e exclusivo . A iluminação suave, os aromas exclusivos e o atendimento personalizado convidam o paciente a relaxar e se sentir valorizado desde o primeiro momento.

            </p>

            <p>
              Um ambiente seguro e confortável onde você é o único foco de atenção. Destacam-se:

            </p>
            <ul>
              <li>Scanner intraoral para modelagem digital 3D, para o planejamento estético.</li>
              <li>Sistemas avançados de clareamento dental</li>
              <li>
                Privacidade e conforto em cada detalhe.
              </li>
            </ul>
          </Section>
        </ContentContainer>
      </PageContainer>
    </>
  );
};

export default AboutPage;
