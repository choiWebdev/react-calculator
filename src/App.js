import { useState } from 'react';
import './App.scss';
import Display from './Display';
import NumberPad from './NumberPad';

function App() {
const [calc, setCalc] = useState('');

const getButtonText = num => {
  setCalc(prev =>
    prev + num,
  );
};

  return (
    <div className="App">
      <header className="header sr-only"><h1>계산기</h1></header>
      <Display calc={calc} />
      <NumberPad getButtonText={getButtonText} />
    </div>
  );
}

export default App;