import { useState } from 'react';
import styled from 'styled-components';
import GlobalStyles from './GlobalStyles';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  padding: 3rem;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  border: 1px solid rgba(255, 255, 255, 0.1);
  max-width: 500px;
  margin: 0 auto;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const Greeting = styled.h1`
  font-size: 3.5rem;
  margin: 0;
  background: linear-gradient(135deg, #646cff 0%, #ff4646 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
  letter-spacing: -2px;
`;

const InputWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  text-align: left;
`;

const Label = styled.label`
  font-size: 0.9rem;
  font-weight: 600;
  color: #888;
  margin-left: 0.5rem;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  font-size: 1.1rem;
  border-radius: 12px;
  border: 2px solid transparent;
  background: #1a1a1a;
  color: white;
  transition: all 0.3s ease;
  outline: none;

  &:focus {
    border-color: #646cff;
    box-shadow: 0 0 0 4px rgba(100, 108, 255, 0.2);
    background: #242424;
  }

  &::placeholder {
    color: #444;
  }
`;

function App() {
    const [name, setName] = useState('World');

    return (
        <>
            <GlobalStyles />
            <Container>
                <Greeting>Hello, {name}!</Greeting>
                <InputWrapper>
                    <Label htmlFor="name-input">Change your name</Label>
                    <StyledInput
                        id="name-input"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Type your name..."
                    />
                </InputWrapper>
            </Container>
        </>
    );
}

export default App;
