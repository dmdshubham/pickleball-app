export const validateTournamentData = tournamentRes => {
  let tournamentResult = {};
  tournamentResult.tournaments = tournamentRes?.result ?? [];
  tournamentResult.totalRecords = tournamentRes?.totalRecords ?? 0;
  return tournamentResult;
};
