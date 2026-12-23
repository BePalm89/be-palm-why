import { createClient } from "@/lib/supabase/server";
import QuestionsHeader from "./questions-header";
import { parseQuestionNumber } from "@/lib/utils/parse-question-number";
import { isValidLessonId } from "@/lib/utils/lesson-id";
import { notFound } from "next/navigation";
import QuestionsContent from "./questions-content";
import QuestionsProgress from "./questions-progress";
import AnswerField from "./answer-field";
import LessonAnswer from "./lesson-answer";
import NextQuestion from "./next-question";
import { nextQuestionLink } from "../_utils/next-question-link";

type QuestionsContainerProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function QuestionsContainer({
  params,
  searchParams,
}: QuestionsContainerProps) {
  const { id } = await params;

  if (!isValidLessonId(id)) notFound();

  const { n } = await searchParams;

  const questionNumber = parseQuestionNumber(n);

  if (questionNumber === null) notFound();

  const [lessonResponse, questionsResponse] = await Promise.all([
    getLesson(id),
    getQuestions(id),
  ]);

  if (lessonResponse.error) throw lessonResponse.error;
  if (questionsResponse.error) throw questionsResponse.error;

  if (!lessonResponse.data) notFound();

  if (questionsResponse.data.length === 0) notFound();

  if (questionNumber > questionsResponse.data.length) notFound();

  const { data: pathData, error: pathError } = await getColorPath(
    lessonResponse.data.subject,
  );

  if (pathError) {
    console.error(
      `Failed to load path color for subject ${lessonResponse.data.subject}`,
      pathError,
    );
  }

  const color = pathData?.color ?? "var(--color-ink)";

  const questionLink = nextQuestionLink(
    id,
    questionNumber,
    questionsResponse.data.length,
  );

  return (
    <div className="flex-1 bg-paper">
      <div className="mx-auto flex w-full max-w-md flex-col">
        <QuestionsHeader
          id={id}
          totalNumberQuestion={questionsResponse.data.length}
          currentQuestion={questionNumber}
        />
        <QuestionsProgress
          total={questionsResponse.data.length}
          current={questionNumber}
        />

        <main className="flex flex-col gap-3.5 px-5 pt-5 pb-3">
          <QuestionsContent
            color={color}
            title={lessonResponse.data.title}
            question={questionsResponse.data[questionNumber - 1].question}
          />

          <div key={questionNumber} className="flex flex-col gap-3.5">
            <AnswerField />
            <LessonAnswer
              answer={questionsResponse.data[questionNumber - 1].answer}
            />
          </div>

          <NextQuestion href={questionLink.href} label={questionLink.label} />
        </main>
      </div>
    </div>
  );
}

const getQuestions = async (id: string) => {
  const supabase = await createClient();

  const response = await supabase
    .from("cards")
    .select("question, answer")
    .eq("lesson_id", id)
    .eq("kind", "review")
    .order("position");

  return response;
};

const getLesson = async (id: string) => {
  const supabase = await createClient();

  const response = await supabase
    .from("lessons")
    .select("title, subject")
    .eq("id", id)
    .maybeSingle();

  return response;
};

const getColorPath = async (subject: string) => {
  const supabase = await createClient();

  const response = await supabase
    .from("paths")
    .select("color")
    .eq("subject", subject)
    .maybeSingle();

  return response;
};
