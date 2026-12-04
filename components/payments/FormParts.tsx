'use client';

import { useRef, useState, type ReactNode } from 'react';
import {
  AlertCircleIcon,
  ChevronDownXsIcon,
  DateIcon,
  NotesIcon,
  ResizeHandleIcon,
  UploadIcon,
} from '@/components/icons';
import { Checkbox } from '@/components/ui/Checkbox';
import { RadioGroup } from '@/components/ui/RadioGroup';
import styles from './PaymentForm.module.css';

/* ---------- Labels ---------- */

export function FieldLabel({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <span className={styles.label}>
      {required && <span className={styles.required}>*</span>}
      {children}
    </span>
  );
}

/* ---------- Party ---------- */

export const PARTY_TYPES = ['Customer', 'Vendor', 'Commission'] as const;
export type PartyType = (typeof PARTY_TYPES)[number];

export function PartyTypeField({ value, onChange }: { value: PartyType; onChange: (v: PartyType) => void }) {
  return (
    <div className={styles.partyRow}>
      <FieldLabel required>Party Type :</FieldLabel>
      <RadioGroup name="party-type" options={PARTY_TYPES} value={value} onChange={onChange} />
    </div>
  );
}

/** Grey strip with the selected party: name | code | short name */
export function PartySummary({ parts }: { parts: [string, string, string] }) {
  return (
    <div className={styles.partySummary}>
      {parts.map((part, i) => (
        <span key={part} className={i === 0 ? styles.partyName : styles.partyMeta}>
          {part}
        </span>
      ))}
    </div>
  );
}

/* ---------- Cards ---------- */

type SectionCardProps = {
  title: string;
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function SectionCard({ title, aside, className, children }: SectionCardProps) {
  return (
    <section className={[styles.card, className].filter(Boolean).join(' ')}>
      <header className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>{title}</h3>
        {aside}
      </header>
      {children}
    </section>
  );
}

export function CheckboxLabel({ label, size = 'md' }: { label: string; size?: 'md' | 'lg' }) {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      checked={checked}
      onChange={setChecked}
      variant="outline"
      className={size === 'lg' ? styles.checkLg : undefined}
      label={<span className={styles.checkLabel}>{label}</span>}
    />
  );
}

/* ---------- Inputs ---------- */

const CURRENCIES = ['INR', 'USD', 'AED', 'EUR'];

export function AmountField({ label }: { label: string }) {
  const [currency, setCurrency] = useState('INR');
  const [amount, setAmount] = useState('');
  return (
    <div className={styles.field}>
      <FieldLabel required>{label}</FieldLabel>
      <div className={styles.amountRow}>
        <div className={styles.amountInput}>
          <span className={styles.currency}>
            <select
              aria-label="Currency"
              className={styles.currencySelect}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              {CURRENCIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDownXsIcon className={styles.currencyChevron} />
          </span>
          <input
            className={styles.bareInput}
            inputMode="decimal"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, ''))}
          />
        </div>
        <button type="button" className={styles.notesButton} aria-label="Add amount breakup">
          <NotesIcon />
        </button>
      </div>
    </div>
  );
}

export function DateField({ label }: { label: string }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  return (
    <label className={styles.field}>
      <FieldLabel>{label}</FieldLabel>
      <span className={styles.textInput}>
        <input
          className={styles.bareInput}
          type={focused || value ? 'date' : 'text'}
          placeholder="Select Date"
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
        />
        <DateIcon className={styles.inputIcon} />
      </span>
    </label>
  );
}

export function TextField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className={styles.field}>
      <FieldLabel>{label}</FieldLabel>
      <span className={styles.textInput}>
        <input className={styles.bareInput} placeholder={placeholder} />
      </span>
    </label>
  );
}

/* ---------- Payment type ---------- */

type PaymentTypePickerProps = {
  options: readonly string[];
  defaultValue?: string[];
};

/** Pill checkboxes – more than one mode can be used for a split payment. */
export function PaymentTypePicker({ options, defaultValue = [] }: PaymentTypePickerProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set(defaultValue));
  const toggle = (opt: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(opt)) next.delete(opt);
      else next.add(opt);
      return next;
    });

  return (
    <div className={styles.field}>
      <FieldLabel required>Payment Type</FieldLabel>
      <div className={styles.pills}>
        {options.map((opt) => {
          const on = selected.has(opt);
          return (
            <Checkbox
              key={opt}
              checked={on}
              onChange={() => toggle(opt)}
              variant="outline"
              className={styles.pill}
              label={<span className={styles.pillLabel}>{opt}</span>}
            />
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Documents ---------- */

export function AttachFiles({ maxFiles, hint }: { maxFiles: number; hint: string }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<string[]>([]);

  return (
    <div className={styles.attach}>
      <button type="button" className={styles.attachButton} onClick={() => inputRef.current?.click()}>
        <UploadIcon />
        Attach Files
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, maxFiles).map((f) => f.name))}
      />
      {files.length > 0 && <span className={styles.fileList}>{files.join(', ')}</span>}
      <span className={styles.hint}>
        <AlertCircleIcon />
        {hint}
      </span>
    </div>
  );
}

/* ---------- Notes ---------- */

const NOTE_TOOLS = ['Bold', 'Italic', 'Underline', 'UL', 'OL'] as const;

export function NotesEditor() {
  const [active, setActive] = useState<Set<string>>(new Set());
  return (
    <div className={styles.notes}>
      <div className={styles.notesToolbar} role="toolbar" aria-label="Formatting">
        {NOTE_TOOLS.map((tool) => (
          <button
            key={tool}
            type="button"
            aria-pressed={active.has(tool)}
            className={styles.notesTool}
            onClick={() =>
              setActive((prev) => {
                const next = new Set(prev);
                if (next.has(tool)) next.delete(tool);
                else next.add(tool);
                return next;
              })
            }
          >
            {tool}
          </button>
        ))}
      </div>
      <textarea
        className={styles.notesArea}
        placeholder="Enter your internal notes here..."
        data-bold={active.has('Bold') || undefined}
        data-italic={active.has('Italic') || undefined}
        data-underline={active.has('Underline') || undefined}
      />
      <ResizeHandleIcon className={styles.resize} />
    </div>
  );
}
