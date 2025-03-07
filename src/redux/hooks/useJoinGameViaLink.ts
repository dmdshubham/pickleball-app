import { useState } from 'react';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { joinGameViaLink } from '@apis/Services/bracketApiService';
import { joinPickupGame } from '@redux/reducers/bracketsSlice';

const useJoinGameViaLink = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const joinGame = async (gameId: string, gameDayId: string, invitedBy: string) => {
    setLoading(true);
    try {
      const response = await joinGameViaLink(gameId, gameDayId, invitedBy);
      setData(response);
    } catch (err) {
      sentryCaptureException(err, sentryEvents.JOIN_GAME_VIA_LINK);
    } finally {
      setLoading(false);
    }
    return null;
  };

  return { data, loading, joinGame, joinPickupGame };
};

export default useJoinGameViaLink;
