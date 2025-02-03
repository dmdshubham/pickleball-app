import React, { useState } from 'react';
import { View } from 'react-native';
import moment from 'moment';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import TabWithIconAndCalendar from '@components/BracketBuilder/UI/Game/TabWithIconAndCalendar';
import { BracketBuilderEnum } from '@enums/ENUM';
import { DateFormat } from '@constants/common';
import { TabId } from '../types';
import { GameInfoStyles } from '../styles';
import {
  tabsWithRoundRobin,
  goingMemberList,
} from '../../../data/DummyDataList';
import GamesCreated from '../GameCreated';
import BracketPools from '../BracketPools';
import LeaderBoard from '../LeaderBoard';

const BracketGameDetails = () => {
  const [activeTabId, setActiveTabId] = useState<TabId>(
    BracketBuilderEnum.PLAYERS,
  );
  const isOrganizer = true;

  const filteredTabs = isOrganizer
    ? tabsWithRoundRobin
    : tabsWithRoundRobin.filter(
        val =>
          val?.id !== BracketBuilderEnum.EDIT.toLowerCase() &&
          val?.id !== BracketBuilderEnum.POOLS,
      );

  const renderTabContent = () => {
    switch (activeTabId) {
      case BracketBuilderEnum.PLAYERS:
        return (
          <GamesCreated
            playersPlayingData={goingMemberList}
            isGameAccepted={isOrganizer}
            showPlayerNameWithIcon
          />
        );
      case BracketBuilderEnum.POOLS:
        return <BracketPools />;
      case BracketBuilderEnum.MATCHES:
        return;
      case BracketBuilderEnum.STATS:
        return <LeaderBoard />;
      default:
        return null;
    }
  };

  const handleTabPress = (tabId: TabId) => setActiveTabId(tabId);

  return (
    <CommonSafeAreaView style={GameInfoStyles.commonSafeArea}>
      <View style={GameInfoStyles.topTabHeaderStyle}>
        <TabWithIconAndCalendar
          datetime={moment().format(DateFormat.ddd_MMM_DD_h_MM_A)} //TODO: this will came from api, time been not taking it from local
          tabs={filteredTabs}
          onTabPress={handleTabPress}
          activeTabId={activeTabId}
        />
      </View>
      <View style={GameInfoStyles.renderTabsWrapper}>{renderTabContent()}</View>
    </CommonSafeAreaView>
  );
};

export default BracketGameDetails;
