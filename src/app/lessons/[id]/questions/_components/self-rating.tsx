const BASE_CLASS =
  "flex min-h-12 cursor-pointer items-center justify-center rounded-[14px] border-2 border-field-border bg-white px-2 text-center text-[15px] text-ink " +
  "has-checked:font-bold " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";

const OPTIONS = [
  {
    value: "not-know",
    label: "Non lo sapevo",
    checkedClass: "has-checked:border-rating-no has-checked:bg-rating-no-bg",
  },
  {
    value: "almost",
    label: "Quasi",
    checkedClass:
      "has-checked:border-rating-almost has-checked:bg-rating-almost-bg",
  },
  {
    value: "know",
    label: "Lo sapevo",
    checkedClass: "has-checked:border-rating-yes has-checked:bg-rating-yes-bg",
  },
] as const;

export default function SelfRating() {
  return (
    <fieldset className="mt-3.5">
      <legend className="mb-2 text-[14px] font-bold text-muted">
        Com&apos;è andata?
      </legend>
      <div className="grid grid-cols-3 gap-2">
        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`${BASE_CLASS} ${option.checkedClass}`}
          >
            <input
              type="radio"
              name="rating"
              value={option.value}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
