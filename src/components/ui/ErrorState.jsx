import React from 'react';
import styled, { keyframes } from 'styled-components';
import { GradientButton } from './GradientButton';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const Wrap = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: var(--color-bg);
`;

const Card = styled.div`
  background: #fff;
  border: 1px solid #FEE2E2;
  border-radius: var(--radius-xl);
  padding: 48px 40px;
  max-width: 440px;
  width: 100%;
  text-align: center;
  animation: ${fadeIn} 0.4s ease;
  box-shadow: var(--shadow-card);
`;

const Icon = styled.div`font-size: 44px; margin-bottom: 16px;`;

const Title = styled.h2`
  font-family: var(--font-body);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: 10px;
`;

const Message = styled.p`
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: 28px;
`;

const ErrorState = ({ message, onRetry }) => (
  <Wrap>
    <Card>
      <Icon>⚠️</Icon>
      <Title>Something went wrong</Title>
      <Message>{message || 'Failed to load content. Please try again.'}</Message>
      <GradientButton onClick={onRetry}>↺ Retry</GradientButton>
    </Card>
  </Wrap>
);

export default ErrorState;
