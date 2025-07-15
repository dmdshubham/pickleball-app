/* eslint-disable indent */
import React from 'react';
import InviteFriends from './Friends';
import InviteGroups from './Groups';
import InvitePlayers from './Players';
import { CountInt } from '@constants/common';
import InvitePhone from './Phone';
import InviteSelected from './Selected';
import EmptyListComponent from './components/EmptyComponent';

export interface InviteTabSwitcherProps {
  selectedTab: string;
  userId: string;
  gameId: string;
  gameDayId: string;
}

const InviteTabSwitcher: React.FC<InviteTabSwitcherProps> = ({
  selectedTab,
  userId,
  gameId,
  gameDayId,
}) => {
  switch (String(selectedTab)) {
    case String(CountInt.count1):
      return (
        <InviteSelected userId={userId} gameId={gameId} gameDayId={gameDayId} />
      );

    case String(CountInt.count2):
      return (
        <InvitePlayers userId={userId} gameId={gameId} gameDayId={gameDayId} />
      );

    case String(CountInt.count3):
      return (
        <InvitePhone userId={userId} gameId={gameId} gameDayId={gameDayId} />
      );
    case String(CountInt.count4):
      return (
        <EmptyListComponent text={'Labels.brackets.noPlayersFoundForYouYet'} />
      );

    case String(CountInt.count5):
      return (
        <InviteFriends userId={userId} gameId={gameId} gameDayId={gameDayId} />
      );

    case String(CountInt.count6):
      return (
        <InviteGroups userId={userId} gameId={gameId} gameDayId={gameDayId} />
      );

    default:
      return null;
  }
};
export default InviteTabSwitcher;
