import styled from 'styled-components';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const ContactSection = styled.section`
  
  padding: 100px 0;
  background-color: var(--light-color);
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 0 auto 60px;
  
`;

const SectionSubtitle = styled.span`
  display: inline-block;
  font-size: 2rem;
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
  color: var(--primary-color);
`;

const ContactContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  
  @media (max-width: 992px) {
    flex-direction: column;
  }
`;

const ContactInfo = styled.div`
  flex: 1;
  min-width: 300px;
`;

/*const ContactForm = styled.div`
  flex: 2;
  min-width: 300px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  padding: 30px;
`;*/

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 25px;
`;

const InfoIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  
  svg {
    color: white;
    font-size: 20px;
  }
`;

const InfoContent = styled.div`
  h4 {
    margin-bottom: 5px;
    font-size: 1.1rem;
  }
  
  p, a {
    margin-bottom: 0;
    color: var(--gray-color);
  }
  
  a:hover {
    color: var(--primary-color);
  }
`;

const MapContainer = styled.div`
  display: flex;
  height: 250px;
  border-radius: 10px;
  overflow: hidden;
  margin-top: 30px;
  
  iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

/*const Form = styled.form`
  display: flex;
  flex-direction: column;
`;*/

/*const FormGroup = styled.div`
  margin-bottom: 20px;
`;*/

/*const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--primary-color);
`;*/

/*const Input = styled.input`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e9ecef;
  border-radius: 5px;
  font-family: var(--font-secondary);
  transition: var(--transition);
  
  &:focus {
    border-color: var(--primary-color);
    outline: none;
    box-shadow: 0 0 0 3px rgba(30, 95, 116, 0.1);
  }
`;*/

/*const Textarea = styled.textarea`
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #e9ecef;
  border-radius: 5px;
  font-family: var(--font-secondary);
  resize: vertical;
  min-height: 150px;
  transition: var(--transition);
  
  &:focus {
    border-color: var(--primary-color);
    outline: none;
    box-shadow: 0 0 0 3px rgba(30, 95, 116, 0.1);
  }
`;*/

/*const SubmitButton = styled.button`
  background-color: var(--primary-color);
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  border: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  cursor: pointer;
  align-self: flex-start;
  
  &:hover {
    background-color: var(--secondary-color);
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;*/

const WhatsAppButton = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #25D366;
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  margin-top: 20px;
  
  svg {
    margin-right: 10px;
  }
  
  &:hover {
    background-color: #128C7E;
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const Contact = () => {
  /*const handleSubmit = (e) => {
    e.preventDefault()};*/

  return (
    <ContactSection id="contato">
      <div className="container">
        <SectionHeader>
          <SectionTitle>Agende sua avaliação</SectionTitle>
          <SectionDescription>
            Fale com nossa equipe para avaliar seu caso com clareza e iniciar seu tratamento com segurança.
            Você pode agendar pelo WhatsApp, telefone ou visitar nossa clínica em Águas Claras.
          </SectionDescription>
        </SectionHeader>

        <ContactContainer>
          <ContactInfo>
            <InfoItem>
              <InfoIcon>
                <FaMapMarkerAlt />
              </InfoIcon>
              <InfoContent>
                <h4>Endereço</h4>
                <a href="https://www.waze.com/en/live-map/directions?latlng=-15.839015316472397%2C-48.02730202674866"
                  target="_blank"
                  rel="noopener noreferrer">
                  <p>Av. Pau Brasil, Blvd Norte, 6</p>
                  <p>Salas 1707/1708, Águas Claras</p>
                  <p>Brasília - DF, 71916-500</p>
                </a>
              </InfoContent>
            </InfoItem>

            <InfoItem>
              <InfoIcon>
                <FaPhone />
              </InfoIcon>
              <InfoContent>
                <h4>Telefone</h4>
                <p>
                  <a href="tel:+556196263616">(61) 9.9626-3616</a>
                </p>
              </InfoContent>
            </InfoItem>

            <InfoItem>
              <InfoIcon>
                <FaEnvelope />
              </InfoIcon>
              <InfoContent>
                <h4>Email</h4>
                <p><a href="mailto:contato@loungeodontologia.com.br">contato@loungeodontologia.com.br</a></p>
              </InfoContent>
            </InfoItem>

            <WhatsAppButton href="https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o!" target="_blank" rel="noopener noreferrer"
              onClick={() => {
                if (typeof window.gtag_report_conversion === 'function') {
                  window.gtag_report_conversion("https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20minha%20avalia%C3%A7%C3%A3o!");
                }
              }}
            >
              <FaWhatsapp /> Falar no WhatsApp e agendar avaliação
            </WhatsAppButton>

            <MapContainer>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.333842313659!2d-48.02977015943889!3d-15.839041724121318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a33f214dba527%3A0x5a47eafd3a81b575!2sLounge%20odontologia!5e0!3m2!1spt-BR!2sbr!4v1699451888257!5m2!1spt-BR!2sbr"
                title="Localização da Lounge Odontologia"
                allowFullScreen=""
                loading="lazy"
                aria-label="Mapa mostrando a localização da clínica Lounge Odontologia"
              ></iframe>
            </MapContainer>

          </ContactInfo>

          {/*<ContactForm>
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Nome Completo</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Seu nome completo"
                  required
                  aria-required="true"
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Seu email"
                  required
                  aria-required="true"
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Seu telefone"
                  required
                  aria-required="true"
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="service">Serviço de Interesse</Label>
                <Input
                  as="select"
                  id="service"
                  name="service"
                  required
                  aria-required="true"
                >
                  <option value="">Selecione um serviço</option>
                  {serviceCategories.map((category) => (
                    <optgroup key={category.id} label={category.title}>
                      {category.services.map((service) => (
                        <option key={service.id} value={service.slug}>
                          {service.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  <option value="outro">Outro</option>
                </Input>
              </FormGroup>

              <FormGroup>
                <Label htmlFor="message">Mensagem</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Sua mensagem"
                  required
                  aria-required="true"
                ></Textarea>
              </FormGroup>

              <SubmitButton type="submit">Enviar Mensagem</SubmitButton>
            </Form>
          </ContactForm> */}

        </ContactContainer>
      </div>
    </ContactSection>
  );
};

export default Contact;
