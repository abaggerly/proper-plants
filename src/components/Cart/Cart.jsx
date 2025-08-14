import CartItem from "./CartItem";
import "./cart.css";

export default function Cart({ items, onInc, onDec, onRemove }) {
  return (
    <aside className="cart">
      <h2>Cart</h2>
      {items.length === 0 && (
        <p className="muted">Your cart is empty. Add some plants 🌱</p>
      )}
      <ul className="cart-list">
        {items.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onInc={() => onInc(item.id)}
            onDec={() => onDec(item.id)}
            onRemove={() => onRemove(item.id)}
          />
        ))}
      </ul>
    </aside>
  );
}
