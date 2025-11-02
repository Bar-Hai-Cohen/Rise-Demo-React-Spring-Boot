// ===== Logic =====
import { useState } from "react";
import { useContext } from "react";
import styled from "styled-components";
import AddTransactionModal from "../components/AddTransactionModal.jsx";
import { TransactionsContext } from "../context/TransactionsContext";


export default function Transactions() {

 // Transactions context

const { transactions, setTransactions } = useContext(TransactionsContext);
const handleAdd = (newTx) => {
    setTransactions([...transactions, newTx]);
  }


  // Modal state
  const [open, setOpen] = useState(false);

  // Add transaction logic
  const addTransaction = (tx) => {
    setTransactions([
      ...transactions,
      {
        ...tx,
        id: Date.now(),
        amount: tx.type === "expense" ? -Math.abs(tx.amount) : Math.abs(tx.amount),
      },
    ]);
  };

  return (
    <Wrapper>
      <Header>
        <h1>Transactions</h1>
        <AddButton onClick={() => setOpen(true)}>+ Add Transaction</AddButton>
      </Header>

      {/* Desktop Table */}
      <Table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.desc}</td>
              <td>{t.category}</td>
              <td className={t.type}>
                {t.type === "income" ? "+" : ""}
                {t.amount.toLocaleString()} ₪
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Mobile Cards */}
      <CardList>
        {transactions.map((t) => (
          <Card key={t.id}>
            <h3>{t.desc}</h3>
            <p>{t.date} • {t.category}</p>
            <span className={t.type}>
              {t.type === "income" ? "+" : ""}
              {t.amount.toLocaleString()} ₪
            </span>
          </Card>
        ))}
      </CardList>

      {/* Modal */}
      {open && (
        <AddTransactionModal
          onClose={() => setOpen(false)}
          onSave={addTransaction}
        />
      )}
    </Wrapper>
  );
}

// ===== Styling =====
const Wrapper = styled.section`
  padding: 32px;
  max-width: 1100px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h1 {
    font-size: 1.8rem;
    color: ${({ theme }) => theme.colors.text};
  }
`;

const AddButton = styled.button`
  background: ${({ theme }) => theme.colors.accent};
  border: none;
  color: #fff;
  padding: 10px 16px;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
  &:hover {
    background: #0081a8ff;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  th, td {
    text-align: left;
    padding: 14px 18px;
  }

  th {
    background: #f0f2f3;
    color: #555;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  td {
    border-top: 1px solid ${({ theme }) => theme.colors.border};
  }

  .income {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }

  .expense {
    color: #ff4d4d;
    font-weight: 600;
  }

  @media (max-width: 700px) {
    display: none;
  }
`;

const CardList = styled.div`
  display: none;

  @media (max-width: 700px) {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 14px 16px;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.03);

  h3 {
    margin: 0;
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin: 4px 0;
    color: #555;
    font-size: 0.9rem;
  }

  span {
    display: inline-block;
    font-weight: 600;
    margin-top: 4px;
  }

  .income {
    color: ${({ theme }) => theme.colors.accent};
  }

  .expense {
    color: #ff4d4d;
  }
`;
