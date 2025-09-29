import styled from 'styled-components';
import { theme } from '../../theme';

export const TransactionList = styled.div`
  margin-top: ${theme.spacing.xxxl};
`;

export const SectionTitle = styled.h2`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.xxl};
  margin-bottom: ${theme.spacing.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
`;

export const TransactionCard = styled.div`
  background: ${theme.colors.background.primary};
  border: 1px solid ${theme.colors.border.light};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.xl};
  margin-bottom: ${theme.spacing.lg};
  box-shadow: ${theme.shadows.sm};
  transition: box-shadow ${theme.transitions.normal}, transform ${theme.transitions.fast};

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-1px);
  }
`;

export const TransactionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${theme.spacing.sm};
  flex-wrap: wrap;
  gap: ${theme.spacing.sm};
`;

export const TransactionAmount = styled.div`
  font-size: ${theme.typography.fontSize.xxl};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.success};
`;

export const TransactionId = styled.div`
  font-size: ${theme.typography.fontSize.sm};
  color: ${theme.colors.text.secondary};
  font-family: ${theme.typography.fontFamily.mono};
  background: ${theme.colors.background.light};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.sm};
`;

export const TransactionDescription = styled.div`
  color: ${theme.colors.text.primary};
  font-size: ${theme.typography.fontSize.md};
  margin-bottom: ${theme.spacing.sm};
  line-height: ${theme.typography.lineHeight.normal};
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: pre-wrap;
`;

export const TransactionTimestamp = styled.div`
  color: ${theme.colors.text.secondary};
  font-size: ${theme.typography.fontSize.sm};
  font-style: italic;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxxxl} ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
  background: ${theme.colors.background.light};
  border-radius: ${theme.borderRadius.md};
  border: 2px dashed ${theme.colors.border.medium};
`;

export const EmptyStateIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${theme.spacing.lg};
`;

export const EmptyStateText = styled.div`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.medium};
`;

export const LoadingState = styled.div`
  text-align: center;
  padding: ${theme.spacing.xxxxl} ${theme.spacing.xl};
  color: ${theme.colors.text.secondary};
`;

export const ErrorState = styled.div`
  background: ${theme.colors.errorLight};
  border: 1px solid ${theme.colors.errorBorder};
  color: ${theme.colors.error};
  padding: ${theme.spacing.lg};
  border-radius: ${theme.borderRadius.md};
  margin-bottom: ${theme.spacing.xl};
  font-weight: ${theme.typography.fontWeight.medium};
`;
