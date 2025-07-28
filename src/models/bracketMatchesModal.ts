import { SystemMatchesInfoProps } from '../types/common';

export const updatePoolsMatches = (data: SystemMatchesInfoProps[]) => {
  const updatedDataArr = data
    ? data.map(item => {
        return {
          match_uuid: item?.match_uuid,
          pool_id: item?.pool_uuid,
          server: item.server,
          match_status: item.match_status,
          match_completed_type: item.match_completed_type,
          winner: item.winner,
          current_game: item.current_game,
          match_number: item?.match_number,
          display_match_number: item.display_match_number,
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
          bracket_format_title: item?.bracket_format_title,
          format_title: item.format_title,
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
          score_format_uuid: item.score_format_uuid,
          team_one_uuid: item.team_one_uuid,
          team_two_uuid: item.team_two_uuid,
          team_one_b_uuid: item?.team_one_b_uuid,
          team_two_b_uuid: item?.team_two_b_uuid,
          player_one_info: {
            name:
              item.team_one_player_one_first_name +
              ' ' +
              item.team_one_player_one_last_name,
            profile: item.team_one_player_one_picture,
            country: item.team_one_player_one_country,
            uuid: item.team_one_player_one_uuid,
          },
          player_two_info: {
            name:
              item.team_one_player_two_first_name +
              ' ' +
              item.team_one_player_two_last_name,
            profile: item.team_one_player_two_picture,
            country: item.team_one_player_two_country,
            uuid: item.team_one_player_two_uuid,
          },
          player_three_info: {
            name:
              item.team_two_player_one_first_name +
              ' ' +
              item.team_two_player_one_last_name,
            profile: item.team_two_player_one_picture,
            country: item.team_two_player_one_country,
            uuid: item.team_two_player_one_uuid,
          },
          player_four_info: {
            name:
              item.team_two_player_two_first_name +
              ' ' +
              item.team_two_player_two_last_name,
            profile: item.team_two_player_two_picture,
            country: item.team_two_player_two_country,
            uuid: item.team_two_player_two_uuid,
          },
          playersIds: [
            item.team_one_player_one_uuid,
            item.team_one_player_two_uuid,
            item.team_two_player_one_uuid,
            item.team_two_player_two_uuid,
          ],
          bye_players: item.bye_players,
        };
      })
    : [];
  return updatedDataArr;
};
