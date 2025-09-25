import {
  PendingResultDataProps,
  PendingResultMatchModalItem,
} from '../types/common';

export const pendingResultMatchModal = (
  data: PendingResultDataProps[],
): PendingResultMatchModalItem[] => {
  const updatedDataArr = data
    ? data.map(item => {
        return {
          date_time: item?.date_time,
          format_id: item?.recording_game_matches[0]?.format_id,
          matchUUID: item?.recording_game_matches[0]?.uuid,
          locationName:
            item?.recording_game_matches[0]
              ?.recording_game_system_location_Desc,
          score_format_id: item.recording_game_matches[0]?.score_format_id,
          allPlayerStatus: [
            {
              userId: item?.recording_game_matches[0]?.team_one_player_one_uuid,
              status:
                item?.recording_game_matches[0]
                  ?.team_one_player_one_confirmed_status,
            },
            {
              userId: item?.recording_game_matches[0]?.team_one_player_two_uuid,
              status:
                item?.recording_game_matches[0]
                  ?.team_one_player_two_confirmed_status,
            },
            {
              userId: item?.recording_game_matches[0]?.team_two_player_one_uuid,
              status:
                item?.recording_game_matches[0]
                  ?.team_two_player_one_confirmed_status,
            },
            {
              userId: item?.recording_game_matches[0]?.team_two_player_two_uuid,
              status:
                item?.recording_game_matches[0]
                  ?.team_two_player_two_confirmed_status,
            },
          ],
          scores: [
            [
              item?.recording_game_matches[0]?.team_one_game_one_score,
              item?.recording_game_matches[0]?.team_two_game_one_score,
            ],
            [
              item?.recording_game_matches[0]?.team_one_game_two_score,
              item?.recording_game_matches[0]?.team_two_game_two_score,
            ],
            [
              item?.recording_game_matches[0]?.team_one_game_three_score,
              item?.recording_game_matches[0]?.team_two_game_three_score,
            ],
            [
              item?.recording_game_matches[0]?.team_one_game_four_score,
              item?.recording_game_matches[0]?.team_two_game_four_score,
            ],
            [
              item?.recording_game_matches[0]?.team_one_game_five_score,
              item?.recording_game_matches[0]?.team_two_game_five_score,
            ],
          ],
          team1: [
            {
              name:
                item?.recording_game_matches[0]
                  ?.team_one_player_one_first_name +
                ' ' +
                item?.recording_game_matches[0]?.team_one_player_one_last_name,
              profileUrl:
                item?.recording_game_matches[0]?.team_one_player_one_picture,
              confirmed:
                item?.recording_game_matches[0]
                  ?.team_one_player_one_confirmed_status,
            },
            {
              name:
                item?.recording_game_matches[0]
                  ?.team_one_player_two_first_name +
                ' ' +
                item?.recording_game_matches[0]?.team_one_player_two_last_name,
              profileUrl:
                item?.recording_game_matches[0]?.team_one_player_two_picture,
              confirmed:
                item?.recording_game_matches[0]
                  ?.team_one_player_two_confirmed_status,
            },
          ],
          team2: [
            {
              name:
                item?.recording_game_matches[0]
                  ?.team_two_player_one_first_name +
                ' ' +
                item?.recording_game_matches[0]?.team_two_player_one_last_name,
              profileUrl:
                item?.recording_game_matches[0]?.team_two_player_one_picture,
              confirmed:
                item?.recording_game_matches[0]
                  ?.team_two_player_one_confirmed_status,
            },
            {
              name:
                item?.recording_game_matches[0]
                  ?.team_two_player_two_first_name +
                ' ' +
                item?.recording_game_matches[0]?.team_two_player_two_last_name,
              profileUrl:
                item?.recording_game_matches[0]?.team_two_player_two_picture,
              confirmed:
                item?.recording_game_matches[0]
                  ?.team_two_player_two_confirmed_status,
            },
          ],
        };
      })
    : [];
  return updatedDataArr;
};
