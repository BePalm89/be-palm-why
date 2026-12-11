-- Domanda e flashcard sono esercizi diversi: possono avere lo stesso testo.
alter table public.cards
  drop constraint cards_lesson_id_question_key,
  add constraint cards_lesson_id_kind_question_key unique (lesson_id, kind, question);