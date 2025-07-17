import React, { useEffect, useState } from 'react';
import InviteFriends from './Friends';
import InviteGroups from './Groups';
import InvitePlayers from './Players';
import { CountInt } from '@constants/common';
import InvitePhone from './Phone';
import InviteSelected from './Selected';
import EmptyListComponent from './components/EmptyComponent';
import { useDispatch, useSelector } from 'react-redux';
import { getInvitePlayerAndGroup } from './reducers/getInvitePlayerAndGroupsSlice';
import { RootState } from '@redux/store';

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
  tierId,
}) => {
  const dispatch = useDispatch();
  const { data } = useSelector(
    (state: RootState) => state?.reducer?.getInvitePlayerAndGroupSlice,
  );
  const { data: updateData, loading } = useSelector(
    (state: RootState) => state?.reducer?.inviteMembersSlice,
  );
  useEffect(() => {
    dispatch(getInvitePlayerAndGroup(tierId));
  }, [updateData]);
  console.log('updateData', updateData);
  console.log('data', data);
  // const [allSelectedData, setAllSelectedData] = useState([
  //   data?.member_ids,
  //   data?.group_ids,
  // ]);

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
        />
      );

    case String(CountInt.count3):
      return (
        <InvitePhone
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          playerIdLoading={loading}
        />
      );
    case String(CountInt.count4):
      return (
        <EmptyListComponent text={'Labels.brackets.noPlayersFoundForYouYet'} />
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
        />
      );

    case String(CountInt.count6):
      return (
        <InviteGroups
          userId={userId}
          gameId={gameId}
          gameDayId={gameDayId}
          tierId={tierId}
          data={data?.group_ids}
          playerIdLoading={loading}
        />
      );

    default:
      return null;
  }
};
export default InviteTabSwitcher;
