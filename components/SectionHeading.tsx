import Reveal from "./Reveal";

type SectionHeadingProps = {
  label: string;
  title: string;
};

// Cabeçalho padrão das seções
export default function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14">
      <p className="font-inconsolata mb-3.5 text-sm" style={{ color: "#4DA3F0" }}>
        {label}
      </p>
      <h2
        className="font-asap max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
        style={{ color: "#F2F4F8" }}
      >
        {title}
      </h2>
    </Reveal>
  );
}
