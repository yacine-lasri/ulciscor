/** Native <details> accordion — accessible, find-in-page friendly, animated via CSS. */
export function Accordion({ label, children }) {
  return (
    <div className="accordion" role="group" aria-label={label}>
      {children}
    </div>
  )
}

export function AccordionItem({ title, children, defaultOpen = false }) {
  return (
    <details open={defaultOpen || undefined}>
      <summary className="label">{title}</summary>
      <div className="pb-6 pl-[1.5rem] text-[0.8125rem] leading-relaxed text-charcoal">{children}</div>
    </details>
  )
}
