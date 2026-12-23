import Link from "next/link";

export type NextQuestionProps = {
  href: string;
  label: string;
};

export default function NextQuestion({ href, label }: NextQuestionProps) {
  return (
    <div className="flex">
      <Link
        className="flex flex-1 justify-center gap-2 self-start rounded-[14px] bg-accent px-5 py-3.25 text-[17px] font-bold text-white"

        href={href}
      >
        {label}
      </Link>
    </div>
  );
}
