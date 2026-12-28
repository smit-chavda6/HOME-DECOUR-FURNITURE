import Link from "next/link";

type SectionHeadingProps = {
  title: React.ReactNode;
  /** One plain sentence under the title. */
  intro?: string;
  action?: { label: string; href: string };
};

/** Section title on the left, an optional plain link on the right. */
export function SectionHeading({ title, intro, action }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <h2 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08]">{title}</h2>
        {intro && <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted">{intro}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="text-[0.9375rem] font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
