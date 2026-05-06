'use client';

import { FitProfile } from '@/lib/utils';

interface MyFitPanelProps {
  isOpen: boolean;
  profile: FitProfile | null;
  draft: FitProfile;
  onDraftChange: (profile: FitProfile) => void;
  onSave: () => void;
  onClear: () => void;
  onClose: () => void;
}

export default function MyFitPanel({
  isOpen,
  profile,
  draft,
  onDraftChange,
  onSave,
  onClear,
  onClose,
}: MyFitPanelProps) {
  return (
    <div className={`qo${isOpen ? ' open' : ''}`} onClick={onClose}>
      <div className="qb fit-panel" onClick={event => event.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '18px' }}>
          <span style={{ fontSize: '9px', letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--gold)' }}>My Fit</span>
          <button className="dr-cl" onClick={onClose}>x</button>
        </div>

        <div className="q-q" style={{ marginBottom: '10px' }}>Your tall-fit profile</div>
        <p className="mi-desc" style={{ marginBottom: '24px' }}>
          Save your height, inseam, and usual fit issue so ALTITUDE can surface more useful length notes across the store.
        </p>

        <div className="fit-form">
          <label>
            <span>Height in cm</span>
            <input value={draft.heightCm} inputMode="numeric" placeholder="180" onChange={event => onDraftChange({ ...draft, heightCm: event.target.value })} />
          </label>
          <label>
            <span>Inseam in cm</span>
            <input value={draft.inseamCm} inputMode="numeric" placeholder="93" onChange={event => onDraftChange({ ...draft, inseamCm: event.target.value })} />
          </label>
          <label>
            <span>Usual size</span>
            <select value={draft.usualSize} onChange={event => onDraftChange({ ...draft, usualSize: event.target.value })}>
              {['XS', 'S', 'M', 'L', 'XL', '2X'].map(size => <option key={size}>{size}</option>)}
            </select>
          </label>
          <label>
            <span>Fit preference</span>
            <select value={draft.fitPreference} onChange={event => onDraftChange({ ...draft, fitPreference: event.target.value as FitProfile['fitPreference'] })}>
              {['Relaxed', 'Tailored', 'Fitted'].map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
          <label className="fit-wide">
            <span>Main fit issue</span>
            <select value={draft.mainIssue} onChange={event => onDraftChange({ ...draft, mainIssue: event.target.value as FitProfile['mainIssue'] })}>
              {['Sleeves', 'Torso', 'Inseam', 'All-over length'].map(option => <option key={option}>{option}</option>)}
            </select>
          </label>
        </div>

        {profile && (
          <div className="fit-saved">
            Saved profile: {profile.heightCm} cm / {profile.inseamCm || 'unknown'} cm inseam / {profile.usualSize}
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
          <button className="btn-p" onClick={onSave}>Save Fit</button>
          <button className="btn-g" onClick={onClear}>Clear</button>
        </div>
      </div>
    </div>
  );
}
