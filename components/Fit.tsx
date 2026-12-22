/** Text in a slot sized for both languages, so switching never moves what is around it. */
export default function Fit({ alt, children }: { alt: string; children: string }) {
  return <span className="fit" data-alt={alt}><span>{children}</span></span>;
}
