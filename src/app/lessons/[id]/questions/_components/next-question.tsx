import Link from "next/link";

export default function NextQuestion() {
  return (
    <div className="flex">
      <Link
        className="flex flex-1 justify-center gap-2 self-start rounded-[14px] bg-accent px-5 py-3.25 text-[17px] font-bold text-white"

        href={"hola"}
      >
        Prossima domanda
      </Link>
    </div>
  );
}
