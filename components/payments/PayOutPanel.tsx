'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import {
  AttachFiles,
  AmountField,
  CheckboxLabel,
  DateField,
  FieldLabel,
  NotesEditor,
  PartySummary,
  PartyTypeField,
  PaymentTypePicker,
  SectionCard,
  TextField,
  type PartyType,
} from './FormParts';
import { PanelScroll, SidePanel } from './SidePanel';
import styles from './PayPanels.module.css';

const PAYMENT_TYPES = ['Cash', 'Card', 'UPI', 'NEFT', 'RTGS', 'IMPS', 'Cheque', 'TDS'] as const;

export function PayOutPanel({ bookingId, onClose }: { bookingId: string; onClose: () => void }) {
  const [party, setParty] = useState<PartyType>('Vendor');
  const [showInternalNotes, setShowInternalNotes] = useState(false);

  return (
    <SidePanel
      title="PayOut"
      code="PO-ABC12"
      bookingId={bookingId}
      onClose={onClose}
      footerSpacing="compact"
      footer={
        <Button variant="primary" className={styles.save} onClick={onClose}>
          Save Details
        </Button>
      }
    >
      <PartyTypeField value={party} onChange={setParty} />
      <PartySummary parts={['Company ABC', 'VE-AB001', 'Company 1']} />

      <div className={styles.totals}>
        <span className={styles.totalChip}>
          <span className={styles.totalLabel}>Total :</span> ₹ 50,000.00
        </span>
        <span className={styles.totalsSlash}>/</span>
        <span>
          Balance : ₹ <span className={styles.negative}>-10,000.00</span>
        </span>
      </div>

      <PanelScroll className={styles.mt24}>
        <SectionCard title="Payment Details" aside={<CheckboxLabel label="Show Advanced Pricing" size="lg" />}>
          <AmountField label="Amount to be Recorded" />
          <DateField label="Payment Date" />
          <PaymentTypePicker options={PAYMENT_TYPES} defaultValue={['Cash']} />
        </SectionCard>

        <SectionCard title="More Details" className={styles.mt24}>
          <TextField label="Payment Reference ID" placeholder="Enter UTR ID" />
          <p className={styles.documentsLabel}>Documents</p>
          <div className={styles.attachTight}>
            <AttachFiles maxFiles={3} hint="Maximum of 3 files can be uploaded" />
          </div>
          <div className={styles.notesField}>
            <FieldLabel>Notes</FieldLabel>
            <NotesEditor />
          </div>
          <button type="button" className={styles.internalNotes} onClick={() => setShowInternalNotes((v) => !v)}>
            <span className={styles.plus}>{showInternalNotes ? '−' : '+'}</span>
            Internal Notes
          </button>
          {showInternalNotes && (
            <div className={styles.notesField}>
              <NotesEditor />
            </div>
          )}
        </SectionCard>
      </PanelScroll>
    </SidePanel>
  );
}
