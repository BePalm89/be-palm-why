export type QuestionsContentProps = {
  title: string;
  color: string;
  question: string;
};

export default function QuestionsContent({
  title,
  color,
  question,
}: QuestionsContentProps) {
  return (
    <div className="flex flex-col gap-2.5 rounded-3xl bg-white p-5">
      <span
        className="self-start rounded-full px-2.5 py-1.25 text-[13px] font-bold"
        style={{
          color,
          backgroundColor: `color-mix(in srgb, ${color} 14%, white)`,
        }}
      >
        {title}
      </span>
      <h1 className="text-[22px] leading-[1.2] font-bold">{question}</h1>
    </div>
  );
}
