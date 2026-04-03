import './NumberPad.scss';
import Button from './Button';

function NumberPad({getButtonText}) {
  const buttonNums = ['C', 'AC', '%', '÷', 7, 8, 9, '×', 4, 5, 6, '-', 1, 2, 3, '+', 0, '.', '＝'];
  return (
    <div className="NumberPad">
      {buttonNums.map((num, index) => (
        <Button key={index} num={num} getButtonText={getButtonText} />
      ))}
    </div>
  );
}

export default NumberPad;