interface Props {
  score: number;
  total: number;
  label?: string;
}

/** Live "Ёсны оноо". It is a game score, not a measure of anyone's respect or character. */
export function ScoreTracker({ score, total, label = 'Ёсны оноо' }: Props) {
  return (
    <div
      className="flex items-center gap-2 rounded-full bg-navy px-3 py-1.5 text-felt"
      role="status"
      aria-label={`${label}: ${total} оноос ${score}`}
    >
      <span className="text-xs font-semibold opacity-80">{label}</span>
      <span className="font-display text-base font-extrabold text-ochre" aria-hidden="true">
        {score}
        <span className="text-felt/60">/{total}</span>
      </span>
    </div>
  );
}
