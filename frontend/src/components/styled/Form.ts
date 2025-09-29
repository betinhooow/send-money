import styled from 'styled-components';
import { theme } from '../../theme';

export const Form = styled.form`
  background: ${theme.colors.background.primary};
  padding: ${theme.spacing.xxxl};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.md};
  margin-bottom: ${theme.spacing.xxxl};
  border: 1px solid ${theme.colors.border.light};
`;

export const FormGroup = styled.div`
  margin-bottom: ${theme.spacing.xl};
`;

export const Label = styled.label`
  display: block;
  margin-bottom: ${theme.spacing.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.sm};
`;

export const Input = styled.input<{ hasError?: boolean }>`
  width: 100%;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border: 2px solid ${props => props.hasError ? theme.colors.form.error : theme.colors.border.medium};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.md};
  transition: border-color ${theme.transitions.normal}, box-shadow ${theme.transitions.normal};
  background-color: ${theme.colors.form.background};
  word-wrap: break-word;
  overflow-wrap: break-word;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? theme.colors.form.error : theme.colors.form.focus};
    box-shadow: 0 0 0 3px ${props => props.hasError ? theme.colors.form.errorShadow : theme.colors.form.focusShadow};
    background-color: ${theme.colors.background.primary};
  }

  &::placeholder {
    color: ${theme.colors.text.light};
  }
`;

export const TextArea = styled.textarea<{ hasError?: boolean }>`
  width: 100%;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  border: 2px solid ${props => props.hasError ? theme.colors.form.error : theme.colors.border.medium};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.md};
  font-family: inherit;
  resize: vertical;
  min-height: 100px;
  transition: border-color ${theme.transitions.normal}, box-shadow ${theme.transitions.normal};
  background-color: ${theme.colors.form.background};
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: pre-wrap;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? theme.colors.form.error : theme.colors.form.focus};
    box-shadow: 0 0 0 3px ${props => props.hasError ? theme.colors.form.errorShadow : theme.colors.form.focusShadow};
    background-color: ${theme.colors.background.primary};
  }

  &::placeholder {
    color: ${theme.colors.text.light};
  }
`;

export const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  background-color: ${props => props.variant === 'secondary' ? theme.colors.secondary : theme.colors.primary};
  color: ${theme.colors.text.white};
  padding: ${theme.spacing.md} ${theme.spacing.xxl};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  min-width: 120px;

  &:hover {
    background-color: ${props => props.variant === 'secondary' ? theme.colors.secondaryHover : theme.colors.primaryHover};
    transform: translateY(-1px);
    box-shadow: ${theme.shadows.lg};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: ${theme.colors.text.light};
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

export const ErrorMessage = styled.div`
  color: ${theme.colors.error};
  font-size: ${theme.typography.fontSize.sm};
  margin-top: ${theme.spacing.xs};
  font-weight: ${theme.typography.fontWeight.medium};
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  justify-content: flex-end;
  margin-top: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;
