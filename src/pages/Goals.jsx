import { useState } from "react";
import styled from "styled-components";

import familyImg from "../assets/RISE.png";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({
    name: "",
    targetAmount: "",
    monthlyDeposit: "",
    autoDate: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addGoal = () => {
    if (!form.name || !form.targetAmount) return;
    setGoals([...goals, { ...form, id: Date.now() }]);
    setForm({
      name: "",
      targetAmount: "",
      monthlyDeposit: "",
      autoDate: "",
      date: "",
    });
  };

  return (
    <Wrapper>
      <Title>💰 Saving Goals</Title>

      {/* ====== FORM ====== */}
      <FormRow>
        <Input
          name="name"
          placeholder="Goal name"
          value={form.name}
          onChange={handleChange}
        />
        <Input
          name="targetAmount"
          placeholder="Target amount"
          value={form.targetAmount}
          onChange={handleChange}
        />
        <Input
          name="monthlyDeposit"
          placeholder="Monthly deposit"
          value={form.monthlyDeposit}
          onChange={handleChange}
        />
        <Input
          name="autoDate"
          placeholder="Auto date (1–31)"
          value={form.autoDate}
          onChange={handleChange}
        />
        <Input
          name="date"
          placeholder="dd/mm/yyyy"
          value={form.date}
          onChange={handleChange}
        />
        <AddButton onClick={addGoal}>Add Goal</AddButton>
      </FormRow>

      {/* ====== IMAGE + VIDEO ====== */}
      <MediaWrapper>
        <ImageBox>
          <img src={familyImg} alt="family" />
        </ImageBox>

        <VideoBox>
          <iframe
            src="https://www.youtube.com/embed/LXb3EKWsInQ"
            title="YouTube video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </VideoBox>
      </MediaWrapper>
    </Wrapper>
  );
}

/* ====== STYLING ====== */

const Wrapper = styled.section`
  padding: 32px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  text-align: center;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 24px;
  color: #0057ff;
`;

const FormRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 40px;
  background: #f6fffb;
  border-radius: 12px;
  padding: 12px;
`;

const Input = styled.input`
  padding: 10px 14px;
  border: 1px solid #00b76f;
  border-radius: 6px;
  outline: none;
  min-width: 160px;
`;

const AddButton = styled.button`
  background: #0057ff;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 10px 18px;
  cursor: pointer;
  font-weight: bold;
`;

/* ✅ תמונה + וידאו */
const MediaWrapper = styled.div`
  display: flex;
  gap: 24px;
  margin-top: 32px;
  justify-content: center;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const ImageBox = styled.div`
  img {
    width: 350px;
    max-width: 90vw;
    border-radius: 12px;
    border: 1px solid #ddd;
  }
`;

const VideoBox = styled.div`
  iframe {
    width: 450px;
    height: 280px;
    max-width: 90vw;
    border-radius: 12px;
    border: 1px solid #ddd;
  }
`;
