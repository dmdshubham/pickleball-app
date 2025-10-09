import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Chips from '@components/Chips';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { isiOS } from '@constants/platform';
import { BehaviourType } from '@enums/ENUM';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { goBack, push } from '@utils/navUtils';
import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import { ButtonRole, CountInt } from '@constants/common';
import ManageGroupList from './ManageGroupList';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { getGetInvitedList } from './hooks/getGetInvitedList';
import { getGetGroupsList } from './hooks/getGetGroupsList';
import Button from '@components/Button';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { intiveTier1 } from '@screens/BracketBuilder/GameTier/reducers/intiveTierSlice';
import { resetData } from '../reducers/deleteMemberSlice';
import { replace } from 'lodash';

const PAGE_LIMIT = CountInt.count10;
const ManageInvites = () => {
  const route = useRoute();
  const swipeableRefs = useRef<{ [key: string]: any }>({});
  const openedRowRefs = useRef<number | null>(null);
  const [searchText, setSearchText] = useState<string>('');
  const [chipsData, setChipsData] = useState(tierManageTabs);
  const [selectedTab, setSelectedTab] = useState(1);
  const onChangeText = (text: string) => {
    setSearchText(text);
  };
  const {
    totalCount: totalCountInvite,
    loadInvited,
    clearInvitedData,
    isLoading: isInviteLoading,
  } = getGetInvitedList();
  const {
    totalCount: totalCountGroups,
    loadGroups,
    clearGroupsData,
  } = getGetGroupsList();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  const { deleteData } = useSelector(
    (state: RootState) => state?.reducer?.deleteMemberSlice,
  );

  const {
    heading = Labels.common.tier1,
    tierId,
    isPrivet = false,
    routeFrom = '',
  } = route.params as {
    heading: string;
    tierId: string | number;
    isPrivet?: boolean;
    routeFrom?: string;
  };

  const { loading: inviteLoading } = useGameInvite();
  const {
    pickupGameData,
    getPickupGameData,
    loading: isLoading,
  } = useGetPickupGameDetails();
  const dispatch = useDispatch();

  useEffect(() => {
    getPickupGameData(route?.params?.gameId);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadInvited({
        page: CountInt.count1,
        limit: PAGE_LIMIT,
        id: tierId,
        gameId: route?.params?.gameId,
      });
      return () => {
        clearInvitedData();
        dispatch(resetData());
      };
    }, [deleteData]),
  );

  useFocusEffect(
    useCallback(() => {
      loadGroups({
        page: CountInt.count1,
        limit: PAGE_LIMIT,
        id: tierId,
        gameId: route?.params?.gameId,
      });
      return () => {
        clearGroupsData();
      };
    }, []),
  );

  useEffect(() => {
    setChipsData([
      {
        id: CountInt.count1,
        label: isLoading
          ? 'Invited'
          : `Invited (${totalCountInvite || CountInt.count0})`,
        route: 'Selected',
      },
      {
        id: CountInt.count2,
        label: isLoading
          ? 'Private Groups'
          : `Private Groups (${totalCountGroups || CountInt.count0})`,
        route: 'Private Groups',
      },
    ]);
    return () => {
      if (!isPrivet) {
        dispatch(intiveTier1(route?.params?.gameId));
      }
    };
  }, [totalCountInvite, totalCountGroups, isLoading]);
  const handleClickTab = (item: { id: number }) => {
    setSelectedTab(item?.id);
  };
  const handleAddPlayer = () => {
    
    push(screens.BRACKET_INVITE_PLAYERS, {
      initialTab:
        totalCountInvite > CountInt.count0 ? CountInt.count1 : CountInt.count3,
      heading: heading,
      tierId: tierId,
      gameId: route?.params?.gameId,
      isPrivet: true
    });
  };

  const handleContinue = () => {
    if (isPrivet) {
      goBack();
    } else if (routeFrom === screens.GAME_DETAILS) {
      dispatch(intiveTier1(route?.params?.gameId));
      goBack();
    } else {
      dispatch(intiveTier1(route?.params?.gameId));
      push(screens.INVITE_SUCCESS, {
        gameId: route?.params?.gameId,
        gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid
          ? pickupGameData?.upcoming_game_days?.[0]?.uuid
          : pickupGameData?.past_game_days?.[0]?.uuid,
        categoryId: pickupGameData?.pickup_game?.category_id,
        organizer: true,
      });
    }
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
            openRowRef={openedRowRefs}
            theme={theme}
            heading={heading}
            tierId={tierId}
            deleteData={deleteData}
            inviteLoading={inviteLoading}
            gameId={route?.params?.gameId}
          />
        );
      case String(CountInt.count2):
        return (
          <ManageGroupList
            groupData={dummyManageInvitesGroups}
            tierId={tierId}
            gameId={route?.params?.gameId}
          />
        );
      default:
        return null;
    }
  };
  return (
    <CommonSafeAreaView>
      {isInviteLoading && (
        <ActivityIndicatorComponent
          withModal={true}
          visible={isInviteLoading}
        />
      )}
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <Header
          title="Buttons.BACK"
          goBack={() => {
            route?.params?.fromCreateGame
              ? replace(screens.SCRAMBLE_BASIC_INFO, {
                  isEdit: true,
                  gameId: route?.params?.gameId,
                })
              : goBack()}
          }
        />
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
        <View style={styles.continueButtonWrapper}>
          <Button
            style={styles.continueButton}
            role={ButtonRole.primary}
            color={theme.colors.textActive}
            onPress={handleContinue}
            title={'Labels.onboarding.continue'}
          />
        </View>
      </KeyboardAvoidingView>
    </CommonSafeAreaView>
  );
};

export default ManageInvites;
