import BackIconLink from "./back-icon-link";

type QuestionsHeaderProps = {
  totalNumberQuestion: number;
  currentQuestion: number;
};

export default function QuestionsHeader({
  totalNumberQuestion,
  currentQuestion,
}: QuestionsHeaderProps) {
  return (
    <header className="flex items-center justify-between px-5 pt-5 pb-2">
      <BackIconLink />
      <p className="text-[16px] font-bold">
        Domanda {currentQuestion} di {totalNumberQuestion}
      </p>
      <div className="size-11" aria-hidden="true" />
    </header>
  );
}
