import styled from 'styled-components';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingButton = styled.a`
  position: fixed;
  right: 1.1rem;
  bottom: 1.3rem;
  z-index: 1200;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  background: #25d366;
  color: #fff;
  padding: 0.72rem 1rem;
  border-radius: 999px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
  font-weight: 700;
  font-size: 0.88rem;
  line-height: 1;
  transition: transform 0.25s ease, background-color 0.25s ease;

  &:hover {
    background: #128c7e;
    color: #fff;
    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    padding: 0.78rem;

    span {
      display: none;
    }
  }
`;

const FloatingWhatsAppButton = () => {
  const whatsappUrl =
    'https://api.whatsapp.com/send?phone=61996263616&text=Quero%20agendar%20uma%20consulta!';

  const handleClick = () => {
    if (typeof window.gtag_report_conversion === 'function') {
      window.gtag_report_conversion(whatsappUrl);
    }
  };

  return (
    <FloatingButton
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp para agendar consulta"
      onClick={handleClick}
    >
      <FaWhatsapp size={20} />
      <span>Agendar no WhatsApp</span>
    </FloatingButton>
  );
};

export default FloatingWhatsAppButton;