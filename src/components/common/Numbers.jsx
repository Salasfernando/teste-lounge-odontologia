import React from 'react';
import styled from 'styled-components';

const NumbersSection = styled.section`
`;

const SectionTitle = styled.h2`
  text-align: center;
  color: var(--primary-color);
  margin-bottom: 1.5rem;
`;

const TrustNumbers = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(120px, 1fr));
  gap: 0.75rem;
  background-color: white;
  border-radius: 14px;
  padding: 5rem;
  margin: 0 auto 0;
  max-width: 1200px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(120px, 1fr));
    padding: 2rem;
  }
`;

const TrustNumberCard = styled.div`
  background: white;
  border-radius: 12px;
  text-align: center;
  padding: 0.9rem;
  box-shadow: var(--gray-color) 0px 4px 12px;

  strong {
    display: block;
    font-size: 1.2rem;
    color: var(--primary-color);
    margin-bottom: 0.25rem;
  }

  span {
    color: var(--dark-color);
    font-size: 0.84rem;
  }
`;

const Numbers = () => {
  return (
    <NumbersSection id="numberCard">
      <div className="container">
        <TrustNumbers>
          <TrustNumberCard>
            <strong>+5 anos</strong>
            <span>atendendo em Águas Claras</span>
          </TrustNumberCard>
          <TrustNumberCard>
            <strong>5 estrelas</strong>
            <span>em avaliações de pacientes</span>
          </TrustNumberCard>
          <TrustNumberCard>
            <strong>Equipe experiente</strong>
            <span>foco em planejamento individual</span>
          </TrustNumberCard>
          <TrustNumberCard>
            <strong>Estrutura moderna</strong>
            <span>conforto e segurança clínica</span>
          </TrustNumberCard>
        </TrustNumbers>
      </div>
    </NumbersSection>
  );
};

export default Numbers;