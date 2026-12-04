'use client';

import { useState } from 'react';
import { EyeIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import {
  AmountField,
  AttachFiles,
  CheckboxLabel,
  DateField,
  NotesEditor,
  PartySummary,
  PartyTypeField,
  PaymentTypePicker,
  SectionCard,
  type PartyType,
} from './FormParts';
import { PanelScroll, SidePanel } from './SidePanel';
import styles from './PayPanels.module.css';

const PAYMENT_TYPES = ['Cash', 'Card', 'UPI', 'NEFT', 'RTGS', 'IMPS', 'Cheque'] as const;

export function PayInPanel({ bookingId, onClose }: { bookingId: string; onClose: () => void }) {
  const [party, setParty] = useState<PartyType>('Customer');
  const [settleFromAdvance, setSettleFromAdvance] = useState(false);

  return (
    <SidePanel
      title="PayIn"
      code="PI-ABC12"
      bookingId={bookingId}
      onClose={onClose}
      footer={
        <Button variant="primary" className={styles.save} onClick={onClose}>
          Save Details
        </Button>
      }
    >
      <PanelScroll>
        <PartyTypeField value={party} onChange={setParty} />
        <PartySummary parts={['Vijay Shaekhawat', 'CU-AB001', 'V.S.']} />

        <div className={styles.thisBooking}>
          <span className={styles.sectionLabel}>This Booking</span>
          <div className={styles.balanceRow}>
            <span className={styles.chip} data-tone="neutral">
              Total : <strong>₹ 1,00,000.00</strong>
            </span>
            <span className={`${styles.chip} ${styles.chipLow}`} data-tone="danger">
              Pending : <strong>₹ 65,000.00</strong>
            </span>
            <span className={`${styles.chip} ${styles.chipLow} ${styles.chipRight}`} data-tone="success">
              Customer Balance : <strong>₹ 1,20,000.00</strong>
            </span>
          </div>
        </div>

        <div className={styles.settle}>
          <Checkbox checked={settleFromAdvance} onChange={setSettleFromAdvance} variant="outline" ariaLabel="Settle from advance payments" />
          <div>
            <p className={styles.settleTitle}>Settle from Advance Payments</p>
            <p className={styles.settleText}>This booking includes advance payments.</p>
          </div>
        </div>

        <div className={styles.approvals}>
          <div className={styles.approvalCard} data-tone="orange">
            <span>Awaiting Approvals</span>
            <strong>₹ 10,000.00</strong>
          </div>
          <div className={styles.approvalCard} data-tone="blue">
            <span>Available to Settle</span>
            <strong>₹ 55,000.00</strong>
          </div>
          <button type="button" className={styles.viewButton}>
            <EyeIcon />
            View
          </button>
        </div>

        <SectionCard title="Payment Details" className={styles.mt28} aside={<CheckboxLabel label="Advance" size="lg" />}>
          <AmountField label="Amount" />
          <DateField label="Payment Date" />
          <PaymentTypePicker options={PAYMENT_TYPES} defaultValue={['Cash']} />
        </SectionCard>

        <SectionCard title="Documents" className={`${styles.mt28} ${styles.documents}`}>
          <div className={styles.attachWrap}>
            <AttachFiles maxFiles={5} hint="Maximum of 5 files can be uploaded, 2MB each." />
          </div>
        </SectionCard>

        <SectionCard title="Internal Notes" className={styles.mt24}>
          <div className={styles.attachWrap}>
            <NotesEditor />
          </div>
        </SectionCard>
      </PanelScroll>
    </SidePanel>
  );
}
