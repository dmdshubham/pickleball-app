import { createNewGame } from '@apis/Services/createGameApiService';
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
  const { gameDirectory } = useSelector(
    (state: RootState) => state.reducer.createNewGroup,
  );

  const modifyGameFormatContent = gameDirectory?.game_formats.map(game => {
    const updatedContent = {
      id: game?.id,
      title: game.game_format,
      isSelected: false,
    };
    return updatedContent;
  });

  const modifyPlayerFormatContent = gameDirectory?.players_types?.map(player => {
    const updatedContent = {
      id: player?.id,
      title: player?.player_type,
      isSelected: false,
    };
    return updatedContent;
  });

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
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, error, sendNewGameDetails, gameFormatInfo, gamePlayerInfo };
};

export default useCreateNewGame;
