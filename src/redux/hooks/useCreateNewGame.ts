import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { createNewGame, editGameById } from '@apis/Services/createGameApiService';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';
import { NewGame } from '@enums/ENUM';
import { RootState } from '@redux/store';
import { CreateGamesParamsProps } from '@screens/CreateGame/CreateNewGame/types';
import { useState } from 'react';
import { useSelector } from 'react-redux';

const useCreateNewGame = () => {
  const [data, setData] = useState<CreateGamesParamsProps>();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const { gameDictionary } = useSelector(
    (state: RootState) => state.reducer.createNewGroup,
  );

  const modifyGameFormatContent = gameDictionary?.game_formats.map(game => ({
    id: game?.id,
    title: game.game_format,
    isSelected: false,
  }));

  const modifyPlayerFormatContent = gameDictionary?.players_types?.map(player => ({
    id: player?.id,
    title: player?.player_type,
    isSelected: false,
  }));

  const gameFormatInfo = [
    {
      slug: NewGame.FORMAT,
      title: NewGame.FORMAT,
      content: modifyGameFormatContent,
    },
  ];

  const gamePlayerInfo = [
    {
      slug: NewGame.PLAYERS,
      title: NewGame.PLAYERS,
      content: modifyPlayerFormatContent,
    },
  ];

  const sendNewGameDetails = async (data: CreateGamesParamsProps) => {
    setLoading(true);
    try {
      const response = await createNewGame(data);
      setData(response);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.POST_CREATE_GAME_API_ERROR);
      sentryCaptureException(error, sentryEvents.CREATE_NEW_GAME);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const editGameDetails = async (gameId: number, data: CreateGamesParamsProps) => {
    setLoading(true);
    try {
      const response = await editGameById(gameId, data);
      return response;
    } catch (err) {
      setError(API_ERROR_RESPONSE.EDIT_GAME_API_ERROR);
      sentryCaptureException(error, sentryEvents.EDIT_GAME);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, error, sendNewGameDetails, editGameDetails, gameFormatInfo, gamePlayerInfo };
};

export default useCreateNewGame;
