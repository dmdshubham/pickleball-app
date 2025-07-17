import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Chips from '@components/Chips';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { BehaviourType } from '@enums/ENUM';
import { useRoute } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, push } from '@utils/navUtils';
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Pressable, View } from 'react-native';

import Header from '@components/Header';
import * as screens from '@constants/screens';
import {
  dummyManageInvites,
  dummyManageInvitesGroups,
  tierManageTabs,
} from '../../../../data/DummyDataList';
import InviteList from './InviteList';
import { createStyles } from './style';
import { CountInt } from '@constants/common';
import ManageGroupList from './ManageGroupList';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { getGetInvitedList } from './hooks/getGetInvitedList';

const ManageInvites = () => {
  const route = useRoute();
  const swipeableRefs = useRef<{ [key: string]: any }>({});

  const [searchText, setSearchText] = useState<string>('');
  const [chipsData, setChipsData] = useState(tierManageTabs);
  const [selectedTab, setSelectedTab] = useState(1);
  const onChangeText = (text: string) => {
    setSearchText(text);
  };
  const { invitedList } = getGetInvitedList();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  const { deleteData } = useSelector(
    (state: RootState) => state?.reducer?.deleteMemberSlice,
  );

  const { heading = Labels.common.tier1, tierId } = route.params as {
    heading: string;
    tierId: string | number;
  };

  const { loading: inviteLoading } = useGameInvite();
  useEffect(() => {
    if (invitedList?.length > CountInt.count0) {
      setChipsData([
        {
          id: CountInt.count1,
          label: `Invited (${invitedList?.length})`,
          route: 'Selected',
        },
        {
          id: CountInt.count2,
          label: 'Private Groups (3)',
          route: 'Private Groups',
        },
      ]);
    }
  }, [invitedList]);
  useEffect(() => {
    if (deleteData?.success) {
      //get Member list API call
    }
  }, [deleteData]);
  const handleClickTab = (item: { id: number }) => {
    setSelectedTab(item?.id);
  };
  const handleAddPlayer = () => {
    push(screens.BRACKET_INVITE_PLAYERS, {
      initialTab: CountInt.count3,
      heading: heading,
      tierId: heading.match(/\d+/)?.[0],
    });
  };

  const renderScreen = () => {
    switch (String(selectedTab)) {
      case String(CountInt.count1):
        return (
          <InviteList
            searchText={searchText}
            setSearchText={setSearchText}
            onChangeText={onChangeText}
            styles={styles}
            data={dummyManageInvites.results.invited_players}
            swipeableRefs={swipeableRefs}
            theme={theme}
            heading={heading}
            tierId={tierId}
          />
        );
      case String(CountInt.count2):
        return <ManageGroupList groupData={dummyManageInvitesGroups} />;
      default:
        return null;
    }
  };
  return (
    <CommonSafeAreaView style={styles.safeAreaContainer}>
      {inviteLoading && (
        <ActivityIndicatorComponent withModal={true} visible={inviteLoading} />
      )}
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <Header title="Buttons.BACK" goBack={goBack} />
        <View style={styles.container}>
          <View style={styles.headingContainer}>
            <Text style={styles.headerTitle} content={heading + ' Players'} />
            <Pressable onPress={() => handleAddPlayer()}>
              <Text
                style={styles.addPlayerText}
                content={'Labels.brackets.addPlayers'}
              />
            </Pressable>
          </View>

          <View style={styles.headerStyle}>
            <Chips
              activeTab={selectedTab}
              handleClick={handleClickTab}
              data={chipsData}
            />
          </View>
          {renderScreen()}
        </View>
      </KeyboardAvoidingView>
    </CommonSafeAreaView>
  );
};

export default ManageInvites;
