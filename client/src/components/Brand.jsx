import Icon from './Icon';

function Brand() {
  return (
    <div className="brand">
      <div className="brand-mark">
        <Icon name="logo" size={21} />
      </div>
      <div>
        <p>Neon Notes</p>
        <span>Private workspace</span>
      </div>
    </div>
  );
}

export default Brand;