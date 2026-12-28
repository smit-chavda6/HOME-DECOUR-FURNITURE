type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Kept for older callers; ignored. */
  delay?: number;
};

/**
 * A plain wrapper. Sections used to fade up as they scrolled into view; this
 * design keeps motion for things the visitor does, so content is simply there.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
