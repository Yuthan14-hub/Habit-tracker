export const calculateProgress = (days) => {
  const completed = days.filter(Boolean).length;
  return Math.round((completed / days.length) * 100);
};
