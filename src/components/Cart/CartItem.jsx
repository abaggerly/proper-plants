export default function CartItem({ item, onInc, onDec, onRemove }) {
  return (
    <li className="cart-item">
      <span className="emoji">{item.image}</span>
      <span className="title">{item.name}</span>

      <div className="qty">
        <button className="icon" onClick={onDec} aria-label="decrease">-</button>
        <span className="count">{item.qty}</span>
        <button className="icon" onClick={onInc} aria-label="increase">+</button>
      </div>

      <button className="remove" onClick={onRemove} aria-label="remove">
        ×
      </button>
    </li>
  );
}
