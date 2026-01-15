import type { BillingMode, Plan } from "../App";

type Props = {
  plan: Plan;
  billing: BillingMode;
};

function kiszamolMegjelenitettAr(haviAr: number, billing: BillingMode) {
  return billing === "yearly" ? haviAr * 11 : haviAr;
}

function formatAr(osszeg:number) {
  return Number.isInteger(osszeg)? String(osszeg) : osszeg.toFixed(2);
}

export default function PriceCard({ plan, billing }: Props) {
  const eves= billing === "yearly";
  const megjelenitettAr = kiszamolMegjelenitettAr(plan.pricePerMonth, billing);

  return (
    <article className={plan.highlighted ? "card card--highlight" : "card"}>
      <div className="card__top">
      <h2 className="card__title">{plan.name}</h2>
      {plan.highlighted && <span className="card__badge">Legnépszerűbb</span>}</div>

      <div className="card__price">
        <span className="card__amount">${formatAr(megjelenitettAr)}</span>
        <span className="card__period">{eves ? "/ év" : "/ hó"}</span>
      </div>

      <ul className="card__features">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <button className={plan.highlighted ? "btn btn--highlight" : "btn"} type="button">
        Részletek
      </button>
    </article>
  );
}
