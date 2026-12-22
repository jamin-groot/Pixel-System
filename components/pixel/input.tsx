'use client'
import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'

export type FieldProps = {
  label: string
  /** Keeps the label for screen readers only, for search boxes and filters. */
  hideLabel?: boolean
  /** Help shown under the field. */
  hint?: ReactNode
  /** Says what is wrong and how to fix it. Replaces the hint. */
  error?: ReactNode
}
export type InputProps = FieldProps & InputHTMLAttributes<HTMLInputElement> & { icon?: IconName }
export type TextareaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>
export type SelectProps = FieldProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> & { options: { value: string; label: string }[] }

/** The label, box, hint and error every field shares. */
export function Field({ id, label, hideLabel, hint, error, icon, end, children }: FieldProps & { id: string; icon?: IconName; end?: ReactNode; children: ReactNode }) {
  return (
    <div className="px-field" data-error={error ? '' : undefined} data-icon={icon ? '' : undefined}>
      <label htmlFor={id} className={hideLabel ? 'px-hidden' : undefined}>{label}</label>
      <div className="px-field-box">{icon && <Icon name={icon} />}{children}{end}</div>
      {(error || hint) && <p id={`${id}n`}>{error && <Icon name="warning" scale={1} />}{error || hint}</p>}
    </div>
  )
}
export const wire = (id: string, p: FieldProps) => ({ id, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? `${id}n` : undefined })

export function Input({ label, hideLabel, hint, error, icon, id, className = '', ...rest }: InputProps) {
  const auto = useId(), use = id ?? auto, f = { label, hideLabel, hint, error }
  return <Field {...f} id={use} icon={icon}><input {...rest} {...wire(use, f)} className={className} /></Field>
}
export function Textarea({ label, hideLabel, hint, error, id, className = '', rows = 4, ...rest }: TextareaProps) {
  const auto = useId(), use = id ?? auto, f = { label, hideLabel, hint, error }
  return <Field {...f} id={use}><textarea rows={rows} {...rest} {...wire(use, f)} className={className} /></Field>
}
export function Select({ label, hideLabel, hint, error, id, options, className = '', ...rest }: SelectProps) {
  const auto = useId(), use = id ?? auto, f = { label, hideLabel, hint, error }
  return <Field {...f} id={use} end={<Icon name="down" scale={1} className="px-field-end" />}><select {...rest} {...wire(use, f)} className={className}>{options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select></Field>
}
