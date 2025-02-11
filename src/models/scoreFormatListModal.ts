import { ScoreFormatResponseType } from '@screens/BracketBuilder/Scramble/BasicInfo/types';

export const updateScoreFormatList = (data: ScoreFormatResponseType[]) => {
  const updatedDataArr = data
    ? data.map(item => {
        return {
          value: item?.score_format_id,
          title: item?.title,
          label: item?.shorthand,
          max_games: item?.max_games,
          game_best: item?.game_best,
          is_enabled: item?.is_enabled,
          max_score: item?.max_score,
          win_difference: item?.win_difference,
        };
      })
    : [];
  return updatedDataArr;
};
