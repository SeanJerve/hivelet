// The workspace's decision dialog (components/ui/ConfirmDialog.vue inside WsModal, size sm,
// `decision`): the title with the close button, the message in ink-soft (pre-line, so a blank
// line separates its parts), then Cancel and the confirm pill. Used here for Reserve unit,
// whose wording is InquiriesView.vue's own (handleReserveToggle, 24 Nov 2026).
import React from 'react';
import {X} from 'lucide-react';
import {C, GL, sora} from '../theme';
import {Btn, Glass} from './Kit';

export const DECIDE_W = 448;
export const DecideDialog: React.FC<{title: string; message: string; confirm: string; press?: number}> = ({title, message, confirm, press = 0}) => (
  <Glass tone="float" r={24} style={{width: DECIDE_W}}>
    <div style={{padding: '16px 16px 16px 24px', borderBottom: `1px solid ${GL.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
      <div style={{fontFamily: sora, fontSize: 18, lineHeight: '24.75px', fontWeight: 600, letterSpacing: '-0.025em'}}>{title}</div>
      <span style={{width: 44, height: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><X size={16} /></span>
    </div>
    <div style={{padding: 24, fontSize: 14, lineHeight: '24px', color: GL.inkSoftFloat, whiteSpace: 'pre-line'}}>{message}</div>
    <div style={{padding: '16px 24px 24px', borderTop: `1px solid ${GL.line}`, display: 'flex', justifyContent: 'flex-end', gap: 12}}>
      <Btn kind="quiet" style={{color: GL.inkSoftFloat}}>Cancel</Btn>
      <Btn kind="brand" press={press}>{confirm}</Btn>
    </div>
  </Glass>
);
export const RESERVE = {
  title: 'Reserve unit B3B?',
  message: 'For Kaye Ordoñez.\n\nNew inquiries about B3B will be refused until you unreserve it. This conversation stays open, and you can still move them in.',
  confirm: 'Reserve unit',
  toast: 'Unit B3B reserved',
  toastBody: 'Held for Kaye Ordoñez. New inquiries about it are refused.',
};
void C;
