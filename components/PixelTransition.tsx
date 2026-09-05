'use client';
import { useEffectBinding } from '@/lib/useEffectBinding';
import { initPixelTransition } from '@/lib/effects/pixel-transition';

type Props = { from: string; to: string; triggerId: string; targetId: string; seed: number };

export default function PixelTransition({ from, to, triggerId, targetId, seed }: Props) {
  const ref = useEffectBinding<HTMLDivElement>((el) => initPixelTransition(el, seed));
  return (
    <div className="transition_cubes">
      <div style={{ position: 'relative' }}>
        <div
          ref={ref}
          className="pixel-transition"
          data-from={from}
          data-to={to}
          data-accent="#6FE3FF"
          data-trigger-id={triggerId}
          data-target-id={targetId}
        >
          <div className="pixel-grid" />
        </div>
      </div>
    </div>
  );
}