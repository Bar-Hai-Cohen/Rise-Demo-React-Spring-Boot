import { useContext, useMemo, useState } from "react";
import styled from "styled-components";
import { YearSelector } from "../components/YearSelector";
import { SummaryCards } from "../components/SummaryCards";
import { BarChartYear } from "../components/BarChartYear";
import { ExpensePieChart } from "../components/ExpensePieChart";
import { TransactionsContext } from "../context/TransactionsContext";

import riseHero from "../assets/RISE3.png";

export default function Dashboard() {
  const { transactions } = useContext(TransactionsContext);

  // רשימת שנים מתוך הדאטה (או השנה הנוכחית אם אין נתונים)
  const years = useMemo(() => {
    const s = new Set();
    transactions.forEach((t) => {
      const y = new Date(t.date).getFullYear();
      if (!isNaN(y)) s.add(y);
    });
    if (s.size === 0) s.add(new Date().getFullYear());
    return Array.from(s).sort((a, b) => b - a);
  }, [transactions]);

  const [year, setYear] = useState(() => years[0]);

  // חישובי Invested/Expenses לפי חודשים לשנה שנבחרה + דאטה לפאי
  const { totalInvested, totalExpenses, monthlyData, pieData } = useMemo(() => {
    const monthsOrder = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const init = monthsOrder.map((m) => ({ month: m, income: 0, expense: 0 })); // income=invested
    let investedSum = 0;
    let expensesSum = 0;
    const perCategory = {};

    transactions.forEach((t) => {
      if (!t.date) return;
      const d = new Date(t.date);
      const y = d.getFullYear();
      if (y !== Number(year)) return;

      const mName = d.toLocaleString("en-US", { month: "short" });
      const idx = monthsOrder.indexOf(mName);
      if (idx === -1) return;

      const invested = Number(t.investPortion) || 0;
      const after = Number(t.totalAfterInvest) || 0;

      init[idx].income += invested; // income = invested (round-up)
      init[idx].expense += after; // expense = totalAfterInvest

      investedSum += invested;
      expensesSum += after;

      const cat = t.category || "Other";
      perCategory[cat] = (perCategory[cat] || 0) + invested;
    });

    const pieArr = Object.entries(perCategory).map(([category, value]) => ({
      category,
      value,
    }));

    return {
      totalInvested: investedSum,
      totalExpenses: expensesSum,
      monthlyData: init,
      pieData: pieArr,
    };
  }, [transactions, year]);

  // מבנה שמצפה לו BarChartYear
  const yearlyData = useMemo(
    () => ({ [year]: monthlyData }),
    [monthlyData, year]
  );

  // כרטיסים
  const balance = +(totalInvested - totalExpenses).toFixed(2);

  return (
    <Wrapper>
      <Header>Dashboard - {year}</Header>

      {/* תמונה מוקטנת בפינה הימנית-עליונה */}
      <HeroSingle>
        <img src={riseHero} alt="RISE hero" />
      </HeroSingle>

      <YearSelector year={year} setYear={setYear} options={years} />

      <SummaryCards
        balance={balance}
        income={totalInvested}
        expenses={totalExpenses}
      />

      <ChartsWrapper>
        <BarChartYear yearlyData={yearlyData} year={year} setYear={setYear} />
        <ExpensePieChart
          data={pieData.length ? pieData : [{ category: "No Data", value: 0 }]}
        />
      </ChartsWrapper>
    </Wrapper>
  );
}

/* ===== Styling ===== */
const Wrapper = styled.section`
  position: relative; /* מאפשר מיקום מוחלט של התמונה בפנים */
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.h1`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.colors.accent};
`;

const HeroSingle = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 1;

  img {
    width: 120px; /* <-- הקטנה משמעותית */
    max-width: 20vw;
    height: auto;
    object-fit: contain;
    border-radius: 10px;
    background: #fff;
    border: 1px solid ${({ theme }) => theme.colors.border};
    padding: 6px;
  }

  @media (max-width: 768px) {
    position: static;
    margin: 6px 0 12px;
    display: flex;
    justify-content: flex-end;

    img {
      width: 100px; /* במסך קטן */
    }
  }
`;

const ChartsWrapper = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;
