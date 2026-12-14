import BackToLessonsLink from "./_components/back-to-lesson-link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-4 px-5 text-ink">
      <h1 className="font-heading text-[30px] leading-[1.1] font-bold">
        Domanda non trovata
      </h1>
      <p className="text-[17px] leading-[1.55] text-muted">
        Il link potrebbe essere sbagliato, oppure questa lezioni non ha domande
      </p>
      <BackToLessonsLink />
    </main>
  );
}
