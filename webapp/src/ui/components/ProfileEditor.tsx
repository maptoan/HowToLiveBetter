import React from 'react';
import { Check } from 'lucide-react';
import { deriveNhomTags, NHOM_LABELS } from '../../core/profile';
import type { UserProfile } from '../../core/types';

interface ProfileEditorProps {
  profile: UserProfile;
  onChange: (patch: Partial<UserProfile>) => void;
  compact?: boolean;
}

const FAMILY_CHIPS: Array<{
  key: 'pregnant' | 'infantUnder3' | 'child3to18' | 'elderCare';
  label: string;
}> = [
  { key: 'pregnant', label: 'Mang thai / chuẩn bị / sau sinh < 1 năm' },
  { key: 'infantUnder3', label: 'Có con dưới 3 tuổi' },
  { key: 'child3to18', label: 'Có con 3–18 tuổi' },
  { key: 'elderCare', label: 'Chăm người lớn tuổi' },
];

/**
 * Unified 10-second Profile Form covering all 7 `nhom=` tags & 13 self-check `when()` conditions without overlap.
 */
export const ProfileEditor: React.FC<ProfileEditorProps> = ({ profile, onChange, compact = false }) => {
  const derived = [...deriveNhomTags(profile)];

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Age */}
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Tuổi của bạn (0–120)
          </span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={120}
            step={1}
            placeholder="Ví dụ: 35"
            value={profile.age ?? ''}
            onChange={(e) => {
              const raw = e.target.value.trim();
              if (!raw) {
                onChange({ age: undefined });
                return;
              }
              const n = Number.parseInt(raw, 10);
              if (Number.isFinite(n) && n >= 0 && n <= 120) onChange({ age: n });
            }}
            className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-base"
            style={{
              background: 'var(--bg-subtle)',
              borderColor: 'var(--border-control)',
              color: 'var(--text-primary)',
            }}
          />
        </label>

        {/* Sex */}
        <div>
          <span className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
            Giới tính
          </span>
          <div
            className="grid min-h-[44px] grid-cols-3 overflow-hidden rounded-xl border"
            style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)' }}
            role="group"
            aria-label="Chọn giới tính"
          >
            {[
              { v: 'm' as const, label: 'Nam' },
              { v: 'f' as const, label: 'Nữ' },
              { v: undefined, label: 'Bỏ qua' },
            ].map((opt) => {
              const active = profile.sex === opt.v;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onChange({ sex: opt.v })}
                  className="text-sm font-medium transition-colors"
                  style={{
                    background: active ? 'var(--primary)' : 'transparent',
                    color: active ? 'var(--on-primary)' : 'var(--text-secondary)',
                  }}
                  aria-pressed={active}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 non-overlapping family chips */}
      <div>
        <span className="mb-2 block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
          Hoàn cảnh gia đình hiện tại (chọn nhiều nếu có)
        </span>
        <div className="flex flex-wrap gap-2">
          {FAMILY_CHIPS.map((c) => {
            const active = profile[c.key];
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => onChange({ [c.key]: !active })}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderColor: active ? 'var(--primary)' : 'var(--border-control)',
                  background: active ? 'var(--primary)' : 'var(--bg-surface)',
                  color: active ? 'var(--on-primary)' : 'var(--text-primary)',
                }}
                aria-pressed={active}
              >
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active derived tags preview */}
      {derived.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          <span>Nhóm đang kích hoạt:</span>
          {derived.map((tag) => (
            <span
              key={tag}
              className="rounded-full px-2 py-0.5 font-medium"
              style={{ background: 'var(--bg-petrol-tint)', color: 'var(--primary)' }}
            >
              {NHOM_LABELS[tag] || tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
