import { useState, useEffect } from "react";
import "./App.css";

type Upgrade = {
  id: number;
  name: string;
  type: "click" | "auto";
  amount: number;
  cost: number;
  level: number;
};

function createUpgrades(): Upgrade[] {
  const upgrades: Upgrade[] = [];

  for (let i = 0; i < 30; i++) {
    const isClick = i % 2 === 0;

    const amount = Math.pow(10, i); 
    const cost = Math.pow(10, i + 1);

    upgrades.push({
      id: i,
      name: `Elite Upgrade ${i + 1}`,
      type: isClick ? "click" : "auto",
      amount,
      cost,
      level: 0
    });
  }

  return upgrades;
}

function App() {
  const [basketballs, setBasketballs] = useState(0);
  const [perClick, setPerClick] = useState(1);
  const [perSecond, setPerSecond] = useState(0);
  const [upgrades, setUpgrades] = useState<Upgrade[]>(createUpgrades());

  useEffect(() => {
    const interval = setInterval(() => {
      setBasketballs(prev => prev + perSecond);
    }, 1000);

    return () => clearInterval(interval);
  }, [perSecond]);

  const handleClick = () => {
    setBasketballs(prev => prev + perClick);
  };

  const buyUpgrade = (id: number) => {
    const upgrade = upgrades.find(u => u.id === id);
    if (!upgrade || basketballs < upgrade.cost) return;

    setBasketballs(prev => prev - upgrade.cost);

    if (upgrade.type === "click") {
      setPerClick(prev => prev + upgrade.amount);
    } else {
      setPerSecond(prev => prev + upgrade.amount);
    }

    const updated = upgrades.map(u =>
      u.id === id
        ? {
            ...u,
            level: u.level + 1,
            cost: Math.floor(u.cost * 10)
          }
        : u
    );

    setUpgrades(updated);
  };

  return (
    <div className="container">
      <div className="left">
        <h1>🏀 Basketball Clicker</h1>
        <h2>{basketballs.toLocaleString()} Basketballs</h2>
        <p>
          +{perClick.toLocaleString()} per click | +
          {perSecond.toLocaleString()} per second
        </p>

        <button className="ball" onClick={handleClick}>
          🏀
        </button>
      </div>

      <div className="right">
        <h2>Shop</h2>
        {upgrades.map(upgrade => (
          <button
            key={upgrade.id}
            className="upgrade"
            onClick={() => buyUpgrade(upgrade.id)}
          >
            <strong>{upgrade.name}</strong> Lv.{upgrade.level}
            <br />
            +{upgrade.amount.toLocaleString()}{" "}
            {upgrade.type === "click" ? "per click" : "per sec"}
            <br />
            Cost: {upgrade.cost.toLocaleString()}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
