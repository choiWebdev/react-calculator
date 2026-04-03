import './Button.scss';

function Button({num, getButtonText}) {
  return (
    <button
      className={`Button ${isNaN(num) ? 'operator' : ''} ${num === 0 && 'wide'}`}
      onClick={() => getButtonText(num)}
    >
      {num}
    </button>
  );
}

export default Button;