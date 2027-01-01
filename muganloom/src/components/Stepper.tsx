import { MinusIcon, PlusIcon } from './icons.tsx';

export function Stepper({ value, max, label, onChange }: { value: number; max: number; label: string; onChange(value: number): void }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" aria-label="One fewer" disabled={value <= 1} onClick={() => onChange(value - 1)}><MinusIcon /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)}><PlusIcon /></button>
    </div>
  );
}
