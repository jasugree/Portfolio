/**
 * FadeIn — zero-dependency stagger wrapper.
 * Replaces framer-motion's staggerChildren + item variants.
 *
 * Usage:
 *   <FadeIn>        ← step 0 (instant)
 *   <FadeIn step={1}>  ← step 1 (70ms delay)
 *   <FadeIn step={2}>  ← step 2 (140ms delay)
 *
 * The CSS class `.fade-stagger` + animation-fill-mode:both keeps
 * each element invisible until its delay fires, then fades up.
 */
export default function FadeIn({ children, step = 0, className = '', as: Tag = 'div', id }) {
  return (
    <Tag
      id={id}
      className={`fade-stagger ${className}`}
      style={{ animationDelay: `${step * 0.07}s` }}
    >
      {children}
    </Tag>
  )
}
