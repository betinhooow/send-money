import styled from 'styled-components';
import { theme } from '../../theme';

export const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: ${theme.spacing.xl};
  min-height: 100vh;
  background-color: ${theme.colors.background.primary};
  box-shadow: ${theme.shadows.xl};

  @media (max-width: ${theme.breakpoints.tablet}) {
    margin: 0;
    padding: ${theme.spacing.lg};
    box-shadow: none;
  }
`;

export const Header = styled.header`
  text-align: center;
  margin-bottom: ${theme.spacing.xxxxl};
  padding-bottom: ${theme.spacing.xl};
  border-bottom: 2px solid ${theme.colors.border.light};
`;

export const Title = styled.h1`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.xxxxl};
  margin-bottom: ${theme.spacing.sm};
  font-weight: ${theme.typography.fontWeight.bold};

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.typography.fontSize.xxxl};
  }
`;

export const Subtitle = styled.p`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.lg};
`;
