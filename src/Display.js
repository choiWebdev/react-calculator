import './Display.scss';

function Display({calc}) {
  return (
    <div className="Display">
      <input type="text" value={calc} readOnly />
    </div>
  );
}

export default Display;