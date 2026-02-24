import React from 'react';
import styled from 'styled-components';

const EMAIL = 'adityaen.official101@gmail.com';

const Wrapper = styled.div`
  position: fixed;
  right: 40px;
  bottom: 10px; 
  width: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 90;

  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledLinkWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  &:after {
    content: '';
    display: block;
    width: 1px;
    height: 170px;
    margin: 0 auto;
    background-color: rgba(138, 128, 120, 0.5);
  }

  a {
    margin: 10px auto;
    padding: 10px;
    font-family: var(--font-mono, monospace);
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.15em;
    writing-mode: vertical-rl;
    color: var(--text-color, #333333);
    text-decoration: none;
    transition: transform 0.2s ease, color 0.2s ease;

    &:hover,
    &:focus {
      transform: translateY(-3px);
      color: #FF6B00;
    }
  }
`;

const EmailBar: React.FC = () => (
  <Wrapper aria-label="Email">
    <StyledLinkWrapper>
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </StyledLinkWrapper>
  </Wrapper>
);

export default EmailBar;
