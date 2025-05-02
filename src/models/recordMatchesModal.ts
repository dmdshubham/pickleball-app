import { RecordResultMatchListPropsTypes } from '../types/common';

export const updateRecordMatches = (data: RecordResultMatchListPropsTypes) => {
  const updatedDataArr = data?.results?.recording_game_matches
    ? data.results.recording_game_matches.map(item => {
        return {
          match_uuid: item?.uuid,
          record_game_uuid: item.recording_game_uuid,
          match_status: item.match_status,
          match_completed_type: item.match_completed_type,
          scores: {
            team_one_game_1_score: item.team_one_game_one_score,
            team_one_game_2_score: item.team_one_game_two_score,
            team_one_game_3_score: item.team_one_game_three_score,
            team_one_game_4_score: item.team_one_game_four_score,
            team_one_game_5_score: item.team_one_game_five_score,
            team_two_game_1_score: item.team_two_game_one_score,
            team_two_game_2_score: item.team_two_game_two_score,
            team_two_game_3_score: item.team_two_game_three_score,
            team_two_game_4_score: item.team_two_game_four_score,
            team_two_game_5_score: item.team_two_game_five_score,
          },
          format_id: item.format_id,
          score_format_id: item.score_format_id,
          game_one_status: item.game_one_status,
          game_two_status: item.game_two_status,
          game_three_status: item.game_three_status,
          game_four_status: item.game_four_status,
          game_five_status: item.game_five_status,
          game_one_end_date: item.game_one_end_date,
          game_two_end_date: item.game_two_end_date,
          game_three_end_date: item.game_three_end_date,
          game_four_end_date: item.game_four_end_date,
          game_five_end_date: item.game_five_end_date,
          player_one_info: {
            name:
              item.team_one_player_one_first_name +
              ' ' +
              item.team_one_player_one_last_name,
            profile: item.team_one_player_one_picture,
            uuid: item.team_one_player_one_uuid,
            fixed: true,
          },
          player_two_info: {
            name:
              item.team_one_player_two_first_name +
              ' ' +
              item.team_one_player_two_last_name,
            profile: item.team_one_player_two_picture,
            uuid: item.team_one_player_two_uuid,
            fixed: false,
          },
          player_three_info: {
            name:
              item.team_two_player_one_first_name +
              ' ' +
              item.team_two_player_one_last_name,
            profile: item.team_two_player_one_picture,
            uuid: item.team_two_player_one_uuid,
            fixed: false,
          },
          player_four_info: {
            name:
              item.team_two_player_two_first_name +
              ' ' +
              item.team_two_player_two_last_name,
            profile: item.team_two_player_two_picture,
            uuid: item.team_two_player_two_uuid,
            fixed: false,
          },
          match_players_uuid: [
            item.team_one_player_one_uuid,
            item?.team_one_player_two_uuid,
            item?.team_two_player_one_uuid,
            item?.team_two_player_two_uuid,
          ],
        };
      })
    : [];
  return updatedDataArr;
};
