import React, { useEffect, useState } from 'react';
import InviteFriends from './Friends';
import InviteGroups from './Groups';
import InvitePlayers from './Players';
import { CountInt } from '@constants/common';
import InvitePhone from './Phone';
import InviteSelected from './Selected';
import { useDispatch, useSelector } from 'react-redux';
import { getInvitePlayerAndGroup } from './reducers/getInvitePlayerAndGroupsSlice';
import { RootState } from '@redux/store';
import FrequentPlayers from './FrequentPlayers';
import { getGetInvitedList } from './ManageInvites/hooks/getGetInvitedList';
import { getGetGroupsList } from './ManageInvites/hooks/getGetGroupsList';

export interface InviteTabSwitcherProps {
  selectedTab: string;
  userId: string;
  gameId: string;
  gameDayId: string;
  tierId: string;
}

const InviteTabSwitcher: React.FC<InviteTabSwitcherProps> = ({
  selectedTab,
  userId,
  gameId,
  gameDayId,
  tierId = CountInt.count1,
  saveInvite,
  handleContinue,
  handleSkip,
  setAlertModal,
  alertModal,
}) => {
  const PAGE_LIMIT = CountInt.count60;
  const dispatch = useDispatch();
  const [isChanged, setIsChanged] = useState<boolean>(false);
  const { data } = useSelector(
    (state: RootState) => state?.reducer?.getInvitePlayerAndGroupSlice,
  );
  const {
    data: updateData,
    loading,
    error,
  } = useSelector((state: RootState) => state?.reducer?.inviteMembersSlice);

  const { loadInvited } = getGetInvitedList();
  const { loadGroups } = getGetGroupsList();

  useEffect(() => {
    const params = {
      tierId: tierId,
      gameId: gameId,
    };
    dispatch(getInvitePlayerAndGroup(params));
    if (updateData) {
      setIsChanged(false);
      const params = {
        page: CountInt.count1,
        limit: PAGE_LIMIT,
        id: tierId,
        gameId: gameId,
      };
      loadInvited(params);
      loadGroups(params);
    }
    if (error) {
      setIsChanged(false);
    }
  }, [updateData, error]);

  switch (String(selectedTab)) {
    case String(CountInt.count1):
      return (
        <InviteSelected
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          data={data}
          playerIdLoading={loading}
          isChanged={isChanged}
          setIsChanged={setIsChanged}
          handleContinue={handleContinue}
          handleSkip={handleSkip}
        />
      );

    case String(CountInt.count2):
      return (
        <InvitePlayers
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          data={data}
          playerIdLoading={loading}
          isChanged={isChanged}
          setIsChanged={setIsChanged}
          handleContinue={handleContinue}
          handleSkip={handleSkip}
        />
      );

    case String(CountInt.count3):
      return (
        <InvitePhone
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          data={data}
          tierId={tierId}
          playerIdLoading={loading}
          handleContinue={handleContinue}
          handleSkip={handleSkip}
          isChanged={isChanged}
          setIsChanged={setIsChanged}
          setAlertModal={setAlertModal}
          alertModal={alertModal}
        />
      );
    case String(CountInt.count4):
      return (
        <FrequentPlayers
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          data={data}
          playerIdLoading={loading}
          isChanged={isChanged}
          setIsChanged={setIsChanged}
          handleContinue={handleContinue}
          handleSkip={handleSkip}
        />
      );

    case String(CountInt.count5):
      return (
        <InviteFriends
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          data={data}
          playerIdLoading={loading}
          isChanged={isChanged}
          setIsChanged={setIsChanged}
          handleContinue={handleContinue}
          handleSkip={handleSkip}
        />
      );

    case String(CountInt.count6):
      return (
        <InviteGroups
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          data={data}
          playerIdLoading={loading}
          isChanged={isChanged}
          setIsChanged={setIsChanged}
          handleContinue={handleContinue}
          handleSkip={handleSkip}
        />
      );

    default:
      return null;
  }
};
export default InviteTabSwitcher;
