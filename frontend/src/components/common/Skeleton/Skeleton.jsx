import styles from './Skeleton.module.css';

const VARIANT_CLASS = {
  rect: styles.rect,
  text: styles.text,
  circle: styles.circle,
  pill: styles.pill,
};

export function Skeleton({
  width = '100%',
  height = '1rem',
  radius,
  variant = 'rect',
  className = '',
  style,
}) {
  const variantClass = VARIANT_CLASS[variant] || styles.rect;

  return (
    <span
      aria-hidden="true"
      className={`skeleton-surface ${styles.base} ${variantClass} ${className}`.trim()}
      style={{
        width,
        height,
        ...(radius ? { borderRadius: radius } : {}),
        ...style,
      }}
    />
  );
}
