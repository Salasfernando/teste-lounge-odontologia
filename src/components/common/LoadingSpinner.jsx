import React from 'react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100%;
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 5px solid rgba(30, 95, 116, 0.2);
  border-radius: 50%;
  border-top-color: var(--primary-color);
  animation: ${spin} 1s ease-in-out infinite;
`;

const LoadingSpinner = () => {
  return (
    <SpinnerContainer>
      <Spinner aria-label="Carregando conteúdo" role="status" />
    </SpinnerContainer>
  );
};

export default LoadingSpinner;
