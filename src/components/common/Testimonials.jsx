import React from "react";
import styled from "styled-components";
import { FaStar } from "react-icons/fa";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o";

const TestimonialsSection = styled.section`
  padding: 1px 0;
  background-color: var(--light-color);
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 60px auto 60px;
`;

const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--secondary-color);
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

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
`;

const TestimonialCard = styled.article`
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  padding: 30px;
  transition: var(--transition);
  height: 100%;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 30px var(--primary-color);
  }
`;

const TestimonialRating = styled.div`
  display: flex;
  margin-bottom: 20px;

  svg {
    color: #ffd700;
    margin-right: 5px;
  }
`;

const TestimonialText = styled.blockquote`
  font-style: italic;
  margin-bottom: 20px;
  flex-grow: 1;
  position: relative;
  padding-left: 20px;

  &:before {
    content: '"';
    font-size: 3rem;
    color: var(--primary-color);
    opacity: 0.2;
    position: absolute;
    top: -20px;
    left: -10px;
  }
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
`;

const AuthorImage = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 15px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const AuthorInfo = styled.div`
  h4 {
    margin-bottom: 5px;
    font-size: 1.1rem;
  }

  p {
    margin-bottom: 0;
    font-size: 0.9rem;
    color: var(--gray-color);
  }
`;

const SectionCTA = styled.div`
  margin-top: 5rem;
  text-align: center;
  

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.85rem 1.25rem;
    border-radius: 999px;
    width: 50%;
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
  }
`;

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      text: "Só tenho a agradecer Dr. Murilo e toda equipe da Lounge. Fizemos um processo completo de recuperação e de estética e fiquei muito satisfeito com os resultados. Dr. Murilo sempre muito profissional, atencioso e dedicado para que o resultado final fosse o melhor possível. A clínica e o trabalho foram impecáveis! Recomendo demais!",
      author: "Márcio Braz",
      image:
        "https://lh3.googleusercontent.com/a-/ALV-UjUm-CYnFTb8cRXgnDoKsAUjvVZKzKZr39xuSfceT7reAh9JlhUaBw=w72-h72-p-rp-mo-br100",
    },
    {
      id: 2,
      rating: 5,
      text: "Conheci o trabalho impecável do Dr. Murilo por meio dos meus amigos e fiquei impressionada. Ele deixa o sorriso bonito e muito natural. O atendimento dele e de sua equipe é incrível desde o primeiro contato. A Gabi é extremamente eficiente.Viajei dos Estados Unidos para realizar o procedimento com ele, e tanto o Dr. Murilo quanto sua equipe fizeram todas as acomodações possíveis para me atender. Eles são muito solícitos e profissionais. Meu sorriso ficou perfeito!",
      author: "Barlee",
      image:
        "https://lh3.googleusercontent.com/a-/ALV-UjUxGPR9RHyw9kWs19xDtWY5t2Naq4OcrpQLgMYb5PTKJw3V2E42=w72-h72-p-rp-mo-ba2-br100",
    },
    {
      id: 3,
      rating: 5,
      text: "Gostaria de agradecer ao Dr. Murilo por toda atenção e dedicação, atendimento totalmente humanizado. Um ótimo profissional, atento aos detalhes e ao bem estar do paciente. Melhor experiência que tive até hoje no dentista. Obrigada 🥰",
      author: "Adriana Marconato",
      image:
        "https://lh3.googleusercontent.com/a-/ALV-UjWrbQxv3_13Z_8k7kJ7N70ZNXBS9mO4AlCAPQrWeqFAc5RHLSE=w72-h72-p-rp-mo-br100",
    },
    {
      id: 4,
      rating: 5,
      text: "Recentemente passei por uma situação traumática e o Dr Murilo Salas soube conduzir a situação com muito profissionalismo, passando muita confiança em um momento de incerteza, cuidando além da questão estética. Ah, sempre atento as inovações do mercado para melhor atender os clientes. Obrigado pelas sugestões, empenho e profissionalismo.",
      author: "Darlan Figueiredo",
      image:
        "https://lh3.googleusercontent.com/a-/ALV-UjWfgK9xwvP3jeB18xtnw7smYWub90AVRtKDlKaxMBDVjToMpeM=w72-h72-p-rp-mo-br100",
    },
    {
      id: 5,
      rating: 5,
      text: "Completamente encantada com a Clínica e principalmente com o cuidado, atenção, detalhes e profissionalismo do Dr. Murilo. Atualizado de tudo que é mais recente no mercado com alto conhecimento. Recomento muito!",
      author: "Polyana Ázara",
      image:
        "https://lh3.googleusercontent.com/a-/ALV-UjWITXLje6PxwZzf112tryB5gB1ssYkUBjqByTiazhsP3XsiA9Q=w72-h72-p-rp-mo-br100",
    },
    {
      id: 6,
      rating: 5,
      text: "Uma das melhores empresas de odontologia de águas claras. Provavelmente de Brasília. Profissionais excelentes além de um administrativo super competente.",
      author: "Cristiano Ribeiro",
      image:
        "https://lh3.googleusercontent.com/a/ACg8ocIg7iAKvI7_dI_d9nXGIh1rCBg5WDVhhUheKMqLGtaMHQUJFw=w72-h72-p-rp-mo-ba4-br100",
    },
  ];

  return (
    <TestimonialsSection id="depoimentos">
      <div className="container">
        <SectionHeader>
          <SectionTitle>O Que Nossos Pacientes Dizem</SectionTitle>
          <SectionDescription>
            A satisfação de nossos pacientes é nossa maior recompensa. Confira
            alguns depoimentos de quem já transformou seu sorriso conosco:
          </SectionDescription>
        </SectionHeader>

        <TestimonialsGrid>
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id}>
              <TestimonialRating
                aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}
              >
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </TestimonialRating>
              <TestimonialText>{testimonial.text}</TestimonialText>
              <TestimonialAuthor>
                <AuthorImage>
                  <img
                    src={testimonial.image}
                    alt={`Foto de ${testimonial.author}`}
                    loading="lazy"
                  />
                </AuthorImage>
                <AuthorInfo>
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.location}</p>
                </AuthorInfo>
              </TestimonialAuthor>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>

        <SectionCTA>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Agendar avaliação
          </a>
        </SectionCTA>
      </div>
    </TestimonialsSection>
  );
};

export default Testimonials;
