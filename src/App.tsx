import { useEffect, useState } from "react";
import PriceCard from "./components/PriceCard";
import ToggleSwitch from "./components/ToggleSwitch";

export type Plan = {
  id: number;
  name: string;
  pricePerMonth: number;
  features: string[];
  highlighted: boolean;
};

export type BillingMode = "monthly" | "yearly";

function App() {
  const [csomagok, setCsomagok] = useState<Plan[]>([]);
  const [szamlazas, setSzamlazas] = useState<BillingMode>("monthly");

  // Kezdőbarát: külön kis függvény a váltáshoz (így a JSX tisztább)
  const valtSzamlazas = () => {
    setSzamlazas((elozo) => (elozo === "monthly" ? "yearly" : "monthly"));
  };

  useEffect(() => {
    // A public mappában lévő fájlt így érjük el Vite-ban: /data.json
    fetch("/data.json")
      .then((res) => res.json())
      .then((data: Plan[]) => setCsomagok(data))
      .catch((err) => console.error("Nem sikerült betölteni a data.json-t:", err));
  }, []);

  return (
    <div className="page">
      <header className="header">
        <h1>Áraink</h1>

        <ToggleSwitch billing={szamlazas} onToggle={valtSzamlazas} />

        <p className="subnote">
          Éves előfizetésnél 1 hónap ajándék (11 havi díj).
        </p>
      </header>

      <section className="cards">
        {csomagok.map((csomag) => (
          <PriceCard key={csomag.id} plan={csomag} billing={szamlazas} />
        ))}
      </section>
    </div>
  );
}

export default App;
