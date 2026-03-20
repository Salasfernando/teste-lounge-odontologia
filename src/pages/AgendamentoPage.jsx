import { useState } from 'react';
import styled from 'styled-components';
import SEO from '../components/seo/Seo';

const Wrapper = styled.section`
  padding: 90px 0;
  background: linear-gradient(180deg, #f4f1ea 0%, #ffffff 100%);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 1.1rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  background: white;
  border-radius: 14px;
  box-shadow: 0 8px 26px rgba(0, 0, 0, 0.08);
  padding: 1.25rem;
`;

const Title = styled.h1`
  color: var(--primary-color);
  margin-bottom: 0.9rem;
  font-size: 2rem;

  @media (max-width: 768px) {
    font-size: 1.65rem;
  }
`;

const Description = styled.p`
  margin-bottom: 1rem;
  line-height: 1.65;
`;

const List = styled.ul`
  margin: 0;
  padding-left: 1.2rem;

  li {
    margin-bottom: 0.6rem;
  }
`;

const CTAGroup = styled.div`
  margin-top: 1.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
`;

const CTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  padding: 0.8rem 1.1rem;
  text-decoration: none;
  font-weight: 700;
  transition: var(--transition);

  &.primary {
    background: #25d366;
    color: white;
  }

  &.primary:hover {
    background: #128c7e;
    color: white;
  }

  &.secondary {
    background: var(--primary-color);
    color: white;
  }

  &.secondary:hover {
    background: var(--secondary-color);
    color: white;
  }
`;

const Form = styled.form`
  display: grid;
  gap: 0.7rem;
`;

const Field = styled.input`
  width: 100%;
  border: 1px solid #d9dee3;
  border-radius: 9px;
  padding: 0.75rem 0.8rem;
  font: inherit;

  &:focus {
    border-color: var(--primary-color);
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  border: 1px solid #d9dee3;
  border-radius: 9px;
  padding: 0.75rem 0.8rem;
  font: inherit;

  &:focus {
    border-color: var(--primary-color);
    outline: none;
  }
`;

const SubmitButton = styled.button`
  border: 0;
  border-radius: 999px;
  padding: 0.8rem 1rem;
  font-weight: 700;
  color: white;
  background: var(--primary-color);
  cursor: pointer;
  transition: var(--transition);

  &:hover {
    background: var(--secondary-color);
  }
`;

const AgendamentoPage = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Avaliação geral');

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = encodeURIComponent(
      `Olá! Meu nome é ${name || 'Paciente'}. Quero agendar avaliação. Telefone: ${phone || 'não informado'}. Interesse: ${interest}.`
    );
    const url = `https://api.whatsapp.com/send?phone=61996263616&text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <SEO
        title="Agendar Avaliação - Lounge Odontologia"
        description="Agende sua avaliação odontológica na Lounge Odontologia e receba um plano de tratamento personalizado para o seu sorriso."
        canonicalUrl="https://loungeodontologia.com.br/agendar-avaliacao"
      />

      <Wrapper>
        <div className="container">
          <Grid>
            <Card>
              <Title>Agende sua avaliação odontológica</Title>
              <Description>
                Receba orientação clara sobre o melhor tratamento para o seu caso com equipe experiente,
                atendimento humanizado e foco em resultado funcional e estético.
              </Description>
              <List>
                <li>Avaliação com planejamento individual</li>
                <li>Condições de pagamento e parcelamento explicadas com transparência</li>
                <li>Atendimento em localização fácil em Águas Claras</li>
              </List>

              <CTAGroup>
                <CTA
                  className="primary"
                  href="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar no WhatsApp
                </CTA>
                <CTA className="secondary" href="tel:+556196263616">
                  Ligar agora
                </CTA>
              </CTAGroup>
            </Card>

            <Card>
              <Title>Quero agendar</Title>
              <Description>
                Preencha os campos abaixo e abriremos sua conversa no WhatsApp com a mensagem pronta.
              </Description>

              <Form onSubmit={handleSubmit}>
                <Field
                  type="text"
                  placeholder="Seu nome"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
                <Field
                  type="tel"
                  placeholder="Seu telefone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
                <Select value={interest} onChange={(event) => setInterest(event.target.value)}>
                  <option>Avaliação geral</option>
                  <option>Implantes dentários</option>
                  <option>Lentes de contato dental</option>
                  <option>Alinhadores transparentes</option>
                  <option>Clareamento dental</option>
                </Select>
                <SubmitButton type="submit">Enviar para WhatsApp</SubmitButton>
              </Form>
            </Card>
          </Grid>
        </div>
      </Wrapper>
    </>
  );
};

export default AgendamentoPage;
