
import type{BillingMode}from "../App";


type Props = {
  billing: BillingMode;
  onToggle: () => void;
};

export default function ToggleSwitch({ billing, onToggle }: Props) {
  const eves = billing === "yearly";

  return (
    <div className="toggle">
      <span className={!eves ? "toggle__label toggle__label--active" : "toggle__label"}>
        Havi
      </span>

      <button
        className={eves ? "toggle__btn toggle__btn--on" : "toggle__btn"}
        type="button"
        onClick={onToggle}
        aria-pressed={eves}
        aria-label="Számlázás váltása"
      >
        <span className="toggle__knob" />
      </button>

      <span className={eves ? "toggle__label toggle__label--active" : "toggle__label"}>
        Éves
      </span>
    </div>
  );
}
