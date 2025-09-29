import { useState, useCallback } from 'react';
import { GlobalStyles } from './components/styled/GlobalStyles';
import { Container, Header, Title, Subtitle } from './components/styled/Container';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import type { Transaction } from './types';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTransactionCreated = useCallback((transaction: Transaction) => {
    console.log('New transaction created:', transaction);
    setRefreshTrigger(prev => prev + 1);
  }, []);

  return (
    <>
      <GlobalStyles />
      <Container>
        <Header>
          <Title>💰 Send Money</Title>
          <Subtitle>Create and manage your monetary transactions</Subtitle>
        </Header>
        
        <TransactionForm onTransactionCreated={handleTransactionCreated} />
        <TransactionList key={refreshTrigger} />
      </Container>
    </>
  );
}

export default App;
