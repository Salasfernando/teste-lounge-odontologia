import React from 'react';
import SEO from '../components/seo/Seo';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const PageContainer = styled.div`
  padding: 150px 0 100px;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

const ErrorCode = styled.h1`
  font-size: 8rem;
  color: var(--primary-color);
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    font-size: 6rem;
  }
`;

const ErrorTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: var(--primary-color);
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ErrorDescription = styled.p`
  font-size: 1.2rem;
  margin-bottom: 30px;
  max-width: 600px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 20px;
  
  @media (max-width: 576px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled(Link)`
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

const SecondaryButton = styled(Link)`
  display: inline-block;
  background-color: transparent;
  color: var(--primary-color);
  padding: 11px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition);
  font-family: var(--font-primary);
  border: 1px solid var(--primary-color);
  
  &:hover {
    background-color: var(--primary-color);
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
`;

const NotFoundPage = () => {
  return (
    <>
      <SEO
        title="Página não encontrada | Lounge Odontologia"
        description="A página que você está procurando não foi encontrada. Volte para a página inicial da Lounge Odontologia."
        canonicalUrl="https://loungeodontologia.com.br/404"
        robots="noindex, follow"
        ogImageAlt="Página não encontrada"
        googleSiteVerification="N7Y4Ua7kf8MVVTGCksZ1Y0XwR8GE8YO4cKcofh_wNcM"
      />
      <PageContainer>
        <ErrorCode>404</ErrorCode>
        <ErrorTitle>Página não encontrada</ErrorTitle>
        <ErrorDescription>
          A página que você está procurando pode ter sido removida,
          teve seu nome alterado ou está temporariamente indisponível.
        </ErrorDescription>
        <ButtonGroup>
          <PrimaryButton to="/">Voltar para a página inicial</PrimaryButton>
          <SecondaryButton to="/contato">Entre em contato</SecondaryButton>
        </ButtonGroup>
      </PageContainer>
    </>
  );
};

export default NotFoundPage;
