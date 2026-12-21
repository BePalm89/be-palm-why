export default function AnswerField() {
  return (
    <label className="flex flex-col gap-1.5 text-[14px] font-bold text-muted">
      La tua risposta
      <textarea
        rows={3}
        className="w-full resize-none rounded-2xl border-2 border-field-border bg-white px-3.5 py-3 text-[16px] leading-[1.4] font-normal text-ink"
      />
    </label>
  );
}
