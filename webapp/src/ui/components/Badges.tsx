import React from 'react';
import { CircleDot, Globe, Landmark, Scale, ShieldCheck, TriangleAlert } from 'lucide-react';
import {
  LENS_LABELS,
  RATIO_LABELS,
  type BenefitLens,
  type EntryScope,
  type EvidenceGrade,
  type ValueRatio,
} from '../../core/types';

export const EvidenceBadge: React.FC<{ grade: EvidenceGrade }> = ({ grade }) => {
  if (grade === 'A') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
        style={{ background: 'var(--bg-emerald-soft)', color: 'var(--emerald-text)' }}
        title="Chứng cứ mức A: Thử nghiệm ngẫu nhiên, phân tích gộp lớn hoặc số liệu chính thức"
      >
        <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
        Chứng cứ A
      </span>
    );
  }
  if (grade === 'B') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
        style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
        title="Chứng cứ mức B: Nghiên cứu quan sát/đoàn hệ hoặc đồng thuận chuyên môn"
      >
        <CircleDot className="h-3 w-3 shrink-0" aria-hidden="true" />
        Chứng cứ B
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
      style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
      title="Chứng cứ mức C: Ước tính, kinh nghiệm hoặc điều khoản tham khảo"
    >
      <TriangleAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
      Chứng cứ C
    </span>
  );
};

/**
 * Outlined pill to visually distinguish Author Value Judgment (Level C) from Scientific Evidence Grade (A/B/C)
 */
export const RatioBadge: React.FC<{ ratio: ValueRatio }> = ({ ratio }) => {
  const isTop = ratio === 'rat-cao';
  const isHigh = ratio === 'cao';
  return (
    <span
      className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold"
      style={{
        borderColor: isTop ? 'var(--primary)' : isHigh ? 'var(--amber-accent)' : 'var(--border-control)',
        color: isTop ? 'var(--primary)' : isHigh ? 'var(--amber-text)' : 'var(--text-secondary)',
        background: isTop ? 'var(--bg-petrol-tint)' : 'transparent',
      }}
      title="Nhận định của tác giả (tương đương mức C) về tỷ lệ lợi ích/chi phí, chỉ so trong cùng loại lợi ích"
    >
      {RATIO_LABELS[ratio]}
    </span>
  );
};

export const LensBadge: React.FC<{ lens: BenefitLens }> = ({ lens }) => (
  <span
    className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium"
    style={{ background: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
  >
    {LENS_LABELS[lens]}
  </span>
);

export const ScopeBadge: React.FC<{ scope: EntryScope; compact?: boolean; lawDate?: string }> = ({
  scope,
  compact = false,
  lawDate,
}) => {
  if (scope === 'universal') return null;
  const dateLabel = lawDate || '11/2026';
  if (scope === 'vn_law') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
        style={{ background: 'var(--bg-emerald-soft)', color: 'var(--emerald-text)' }}
        title={`Đã đối chiếu và quy đổi theo pháp luật Việt Nam (mốc ${dateLabel})`}
      >
        <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
        {compact ? 'PL Việt Nam' : `PL Việt Nam · ${dateLabel}`}
      </span>
    );
  }
  if (scope === 'universal_vn_law') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
        style={{ background: 'var(--bg-emerald-soft)', color: 'var(--emerald-text)' }}
        title={`Nguyên lý phổ quát, phần pháp lý đã đối chiếu theo PL Việt Nam (mốc ${dateLabel})`}
      >
        <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
        {compact ? 'Phổ quát · PL VN' : `Phổ quát · PL VN ${dateLabel}`}
      </span>
    );
  }
  if (scope === 'vn_law_alert') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
        style={{ background: 'var(--bg-crimson-soft, var(--bg-amber-soft))', color: 'var(--crimson-text, var(--amber-text))' }}
        title={`Cảnh báo đỏ: Quy định pháp luật Việt Nam (mốc ${dateLabel}) khác biệt căn bản so với nguyên tác Trung Quốc`}
      >
        <TriangleAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
        {compact ? 'PL VN · Khác bản gốc' : `PL VN · Khác bản gốc (${dateLabel})`}
      </span>
    );
  }
  if (scope === 'principle_cn_ref') {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium"
        style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
        title="Nguyên lý dùng được chung, nhưng dẫn chứng luật/mức giá gốc tại Trung Quốc"
      >
        <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />
        {compact ? 'Dẫn luật TQ' : 'Nguyên lý chung · Dẫn luật/giá TQ'}
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
      style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
      title="Thủ tục, chính sách hoặc cơ quan đặc thù của Trung Quốc đại lục (không áp dụng tại VN)"
    >
      <Landmark className="h-3 w-3 shrink-0" aria-hidden="true" />
      {compact ? 'Đặc thù TQ' : 'Đặc thù TQ (không áp dụng tại VN)'}
    </span>
  );
};

export const DisputeBadge: React.FC = () => (
  <span
    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold"
    style={{ background: 'var(--bg-amber-soft)', color: 'var(--amber-text)' }}
    title="Nghiên cứu còn có ý kiến trái chiều — đọc kỹ mục Ghi chú"
  >
    <Scale className="h-3 w-3 shrink-0" aria-hidden="true" />
    Còn tranh cãi
  </span>
);
