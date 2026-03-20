import styled from 'styled-components';

const FAQSection = styled.section`
  padding: 80px 0;
  background: var(--secondary-color);
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 760px;
  margin: 0 auto 2rem;
`;

const Title = styled.h2`
  margin-bottom: 0.9rem;
  color: var(--primary-color);
  font-size: 2rem;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

const Description = styled.p`
  margin: 0;
`;

const FAQGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(260px, 1fr));
  gap: 0.9rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const FAQCard = styled.article`
  background: white;
  border-radius: 12px;
  padding: 1rem 1.1rem;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);

  h3 {
    font-size: 1rem;
    margin: 0 0 0.55rem;
    color: var(--primary-color);
  }

  p {
    margin: 0;
    font-size: 0.93rem;
    line-height: 1.55;
  }
`;

const CTAWrapper = styled.div`
  margin-top: 1.4rem;
  text-align: center;
`;

const CTAButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 0.85rem 1.25rem;
  margin-top: 3rem;
  width: 50%;
  font-weight: 700;
  color: white;
  background: #25d366;
  text-decoration: none;
  transition: var(--transition);

  &:hover {
    background: #128c7e;
    color: white;
    transform: translateY(-2px);
  }
`;

const faqItems = [
  {
    question: 'Como funciona a avaliação inicial?',
    answer:
      'Você passa por uma análise clínica completa, com orientação clara sobre as opções de tratamento e próximos passos para o seu caso.'
  },
  {
    question: 'Quais formas de pagamento vocês aceitam?',
    answer:
      'Trabalhamos com diferentes formas de pagamento e parcelamento. Na avaliação, explicamos as condições mais adequadas para você.'
  },
  {
    question: 'Em quanto tempo vejo resultado?',
    answer:
      'Depende do tratamento indicado. Você recebe um plano com etapas e estimativa de prazo para ter previsibilidade e segurança.'
  },
  {
    question: 'É possível tratar estética e função ao mesmo tempo?',
    answer:
      'Sim. O planejamento busca equilibrar saúde bucal, funcionalidade e estética para um resultado natural e duradouro.'
  }
];

const CommercialFaq = () => {
  return (
    <FAQSection id="faq-comercial">
      <div className="container">
        <SectionHeader>
          <Title>Perguntas frequentes antes de agendar</Title>
          <Description>
            Respostas rápidas para você decidir com confiança e dar o próximo passo no seu tratamento.
          </Description>
        </SectionHeader>

        <FAQGrid>
          {faqItems.map((item) => (
            <FAQCard key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </FAQCard>
          ))}
        </FAQGrid>

        <CTAWrapper>
          <CTAButton
            href="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o"
            target="_blank"
            rel="noopener noreferrer"
          >
            Agendar avaliação agora
          </CTAButton>
        </CTAWrapper>
      </div>
    </FAQSection>
  );
};

export default CommercialFaq;
