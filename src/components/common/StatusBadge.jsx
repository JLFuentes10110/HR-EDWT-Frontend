import { STATUS_COLORS } from '../../utils/constants';

export function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || '#f3f4f6';
  const textColor = getTextColor(status);

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.25rem 0.75rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: '600',
        backgroundColor: color,
        color: textColor,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
      }}
    >
      {status}
    </span>
  );
}

function getTextColor(status) {
  const darkStatuses = ['Approved', 'Complete'];
  if (darkStatuses.includes(status)) {
    return '#065f46';
  }
  return '#1f2937';
}
