import { Sprite } from './sprite'

export type ProgressProps = { label: string; /** 0 to 100. */ value: number }

const stages = ['seed', 'sprout', 'plant', 'bloom'] as const

export function Progress({ label, value }: ProgressProps) {
  const v = Math.max(0, Math.min(100, Math.round(value)))
  const stage = v >= 100 ? 3 : v >= 60 ? 2 : v >= 20 ? 1 : 0
  return (
    <div className="px-progress">
      <Sprite name={stages[stage]} scale={4} />
      <div>
        <div className="px-progress-top" aria-hidden><span>{label}</span><span>{v}%</span></div>
        <div className="px-progress-bar" role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
          {Array.from({ length: 10 }, (_, i) => <i key={i} data-on={v >= (i + 1) * 10 || undefined} />)}
        </div>
      </div>
    </div>
  )
}
