export const pluralizeCourt = (totalCourts: number) => {
  if (totalCourts === 1) {return `${totalCourts} Court`;}
  return `${totalCourts} Courts`;
};
