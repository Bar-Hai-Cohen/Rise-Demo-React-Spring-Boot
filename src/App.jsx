import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import { theme } from "./styles/theme";
import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Goals from "./pages/Goals";
import Insights from "./pages/Insights";
import Login from "./pages/Login";
import InvestmentPlan from "./pages/InvestmentPlan";
import { TransactionsProvider } from "./context/TransactionsContext";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: "Inter", sans-serif;
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export default function App() {
  const user = localStorage.getItem("user");
  const location = useLocation();

  // 👇 אם נכנסים לכתובת הראשית "/" – נשלח תמיד לעמוד התחברות
  if (location.pathname === "/") {
    return <Navigate to="/login" replace />;
  }

  return (
    <ThemeProvider theme={theme}>
      <TransactionsProvider>
        <GlobalStyle />
        {/* נציג את ה־NavBar רק אם המשתמש מחובר */}
        {user && <NavBar />}

        <Routes>
          {/* עמוד התחברות */}
          <Route path="/login" element={<Login />} />

          {/* עמוד בחירת מסלול */}
          <Route
            path="/investment-plan"
            element={
              user ? (
                <InvestmentPlan />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* דשבורד – נפתח רק למשתמשים מחוברים */}
          <Route
            path="/dashboard"
            element={
              user ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* שאר העמודים */}
          <Route
            path="/transactions"
            element={
              user ? (
                <Transactions />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/goals"
            element={
              user ? (
                <Goals />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/insights"
            element={
              user ? (
                <Insights />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </TransactionsProvider>
    </ThemeProvider>
  );
}
