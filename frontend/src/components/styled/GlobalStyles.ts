import { createGlobalStyle } from 'styled-components';
import { theme } from '../../theme';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${theme.typography.fontFamily.primary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${theme.colors.background.secondary};
    color: ${theme.colors.text.primary};
    line-height: ${theme.typography.lineHeight.normal};
  }

  code {
    font-family: ${theme.typography.fontFamily.mono};
  }
`;
