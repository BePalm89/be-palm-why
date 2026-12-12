-- Posizione della carta nel file della lezione: decide l'ordine delle domande.
-- Nullable: le carte vecchie la ricevono rilanciando l'import.
alter table public.cards
  add column position smallint check (position >= 0);