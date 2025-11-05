import { createContext, useState, useEffect } from "react";

export const TransactionsContext = createContext();

export const TransactionsProvider = ({ children }) => {
  // נזהה את המשתמש המחובר
  const [username, setUsername] = useState(() => localStorage.getItem("user") || "defaultUser");

  // נגדיר את המפתחות הדינמיים
  const getTransactionsKey = (user) => `transactions_${user}`;
  const getSavingTypeKey = (user) => `savingType_${user}`;

  // מצבים ראשוניים
  const [transactions, setTransactions] = useState([]);
  const [savingType, setSavingType] = useState("agorot");

  // נקשיב לשינוי המשתמש
  useEffect(() => {
    const handleStorageChange = () => {
      const currentUser = localStorage.getItem("user") || "defaultUser";
      setUsername(currentUser);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // טעינת נתונים רק אחרי שיש username תקף
  useEffect(() => {
    if (!username) return;

    try {
      const storedTx = localStorage.getItem(getTransactionsKey(username));
      const storedType = localStorage.getItem(getSavingTypeKey(username));

      setTransactions(storedTx ? JSON.parse(storedTx) : []);
      setSavingType(storedType || "agorot");
    } catch (err) {
      console.error("Error loading transactions:", err);
      setTransactions([]);
    }
  }, [username]);

  // שמירה אוטומטית — רק כשה־transactions משתנים
  useEffect(() => {
    if (!username) return;
    try {
      localStorage.setItem(getTransactionsKey(username), JSON.stringify(transactions));
    } catch (err) {
      console.error("Error saving transactions:", err);
    }
  }, [transactions, username]);

  // ===== חישוב סכום ההשקעה =====
  const calculateInvestPortion = (amount) => {
    const decimalPart = amount % 1;
    let investPortion = 0;
    if (savingType === "agorot") {
      investPortion = decimalPart === 0 ? 0 : 1 - decimalPart;
    } else if (savingType === "shekels") {
      const nextShekel = Math.ceil(amount);
      investPortion = nextShekel - amount;
    }
    return +investPortion.toFixed(2);
  };

  // ===== הוספת הוצאה =====
  const addTransaction = (tx) => {
    const amount = parseFloat(tx.amount);
    const investPortion = calculateInvestPortion(amount);
    const totalAfterInvest = +(amount + investPortion).toFixed(2);

    const newTx = {
      ...tx,
      id: Date.now(),
      type: "expense",
      savingType,
      originalAmount: amount,
      investPortion,
      totalAfterInvest,
      amount: -Math.abs(totalAfterInvest),
    };

    setTransactions((prev) => [...prev, newTx]);
  };

  // ===== מחיקת הוצאה =====
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TransactionsContext.Provider
      value={{
        transactions,
        setTransactions,
        addTransaction,
        deleteTransaction,
        savingType,
      }}
    >
      {children}
    </TransactionsContext.Provider>
  );
};
