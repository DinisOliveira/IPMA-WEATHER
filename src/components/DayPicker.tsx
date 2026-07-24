const LABELS = ["Hoje", "Amanhã", "Depois de amanhã"];

interface Props {
  active: number;
  onChange: (index: number) => void;
}

export default function DayPicker({ active, onChange }: Props) {
  return (
    <div className="day-picker">
      {LABELS.map((label, idx) => (
        <button
          key={label}
          className={idx === active ? "active" : ""}
          onClick={() => onChange(idx)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
