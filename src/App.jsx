import { useMemo, useState } from "react";
import PLANTS from "./data";
import PlantGrid from "./components/PlantGrid/PlantGrid";
import Cart from "./components/Cart/Cart";
import "./styles.css";

export default function App() {
  // cart holds items as { id, qty }
  const [cart, setCart] = useState([]);

  const addToCart = (id) => {
    setCart((curr) => {
      const found = curr.find((i) => i.id === id);
      if (found) {
        return curr.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...curr, { id, qty: 1 }];
    });
  };

  const inc = (id) =>
    setCart((curr) =>
      curr.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );

  const dec = (id) =>
    setCart((curr) =>
      curr
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );

  const remove = (id) =>
    setCart((curr) => curr.filter((i) => i.id !== id));

  // Join cart with plant details for rendering
  const cartDetailed = useMemo(
    () =>
      cart.map((item) => {
        const plant = PLANTS.find((p) => p.id === item.id);
        return { ...item, ...plant };
      }),
    [cart]
  );

  return (
    <div className="page">
      <header className="header">
        <h1>Proper Plants</h1>
        <h2>Plants</h2>
      </header>

      <main className="layout">
        <PlantGrid plants={PLANTS} onAdd={addToCart} />
        <Cart
          items={cartDetailed}
          onInc={inc}
          onDec={dec}
          onRemove={remove}
        />
      </main>
    </div>
  );
}
