import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: #232526;
  color: #fff;
  text-align: center;
  padding: 1rem 0;
  border-radius: 0 0 1rem 1rem;
  font-size: 0.9rem;
  margin-top: 2rem;
`;

export default function Footer() {
  return (
    <FooterContainer>
      © 2023 NeonMusic. All rights reserved.
    </FooterContainer>
  );
}
