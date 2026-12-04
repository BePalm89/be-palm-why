export const streakLabel = (streak: number): string => {
  if (streak === 0) return "Inizia oggi";
  if (streak === 1) return `${streak} giorno`;
  return `${streak} giorni`;
};
