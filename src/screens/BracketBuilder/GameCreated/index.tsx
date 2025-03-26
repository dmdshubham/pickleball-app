import { PlusBlack } from '@assets/images';
import GameNotAcceptedButton from '@components/BracketBuilder/UI/Game/GameNotAcceptButton';
import { Fragment, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { EmptyFriendsIcon } from '@assets/images';
import ScrollableTabs from '@components/BracketBuilder/UI/Game/ScrollableTabs';
import Button from '@components/Button';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ProfileRatingCard from '@components/ProfileRatingCard';
import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Length,
  Percentages,
  Timeout,
} from '@constants/common';
import { Buttons } from '@constants/labels';
import { BRACKET_INVITE_PLAYERS, INVITE_FRIENDS_TAB } from '@constants/screens';
import { useGameRequest } from '@redux/hooks/useGameRequest';
import { RootState } from '@redux/store';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import { push } from '@utils/navUtils';
import { useEffect } from 'react';
import { scrollableTabs } from '../../../data/DummyDataList';
import GameListEmptyView from '../components/GameListEmptyView';
import { bracketBuilderStyles } from '../styles';
import { GamesCreatedProps, Members, UpdatedGameInvitations } from '../types';
import { styles } from './style';
import { rf } from '@utils/commonUtils';
import {
  NavigationProp,
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import Text from '@components/Text';
import {
  resetActionStatus,
  resetGameInvitationsData,
} from '@redux/reducers/gameRequestSlice';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import {
  resetJoinGameStatus,
  setActivePlayerTypeIndex,
} from '@redux/reducers/inviteToGameSlice';
import { useGameInvite } from '@redux/hooks/useGameInvite';

// eslint-disable-next-line complexity
const GamesCreated = ({
  isGameAccepted,
  isOrganiser,
  showPlayerNameWithIcon,
  gameDayData,
  isInviteEnable,
}: GamesCreatedProps) => {
  const { t } = useTranslation();

  const gameId = gameDayData?.PickupGameUUID;
  const gameDayId = gameDayData?.UUID;

  const navigation = useNavigation<NavigationProp<any>>();
  const dispatch = useDispatch();
  const [isAcceptPressed, setIsAcceptPressed] = useState<boolean>(false);
  const [isDeclinePressed, setIsDeclinePressed] = useState<boolean>(false);
  const [isInviteListNotPrepared, setIsInviteListNotPrepared] =
    useState<boolean>(true);
  const [isInviteAccepted, setIsInviteAccepted] =
    useState<boolean>(isGameAccepted);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const { getPickupGameData } = useGetPickupGameDetails();

  const { activePlayerTypeIndex } = useSelector(
    (state: RootState) => state.reducer.inviteToGame,
  );
  useEffect(() => {
    setActiveTab(activePlayerTypeIndex);
  }, [activePlayerTypeIndex]);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const {
    loading,
    gameInvitations,
    getPickupGameInvitations,
    acceptPickupGameRequest,
    rejectPickupGameRequest,
    requestActionSuccess,
  } = useGameRequest();

  const isFocused = useIsFocused();
  const [updatedGameInvitations, setUpdatedGameInvitations] =
    useState<UpdatedGameInvitations | null>(null);

  const [activeTab, setActiveTab] = useState<number>(0);
  const [memberList, setMemberList] = useState<Members[] | null>(null);

  useEffect(() => {
    if (isFocused) {
      setIsInviteListNotPrepared(true);
    }
    return () => {
      dispatch(resetGameInvitationsData());
      dispatch(resetJoinGameStatus());
      setUpdatedGameInvitations(null);
    };
  }, [isFocused]);

  useFocusEffect(
    useCallback(() => {
      if (gameId && gameDayId) {
        setIsInviteListNotPrepared(true);
        getPickupGameInvitations(gameId, gameDayId);
      }
      return () => {
        dispatch(setActivePlayerTypeIndex(CountInt.count0));
      };
    }, [gameId, gameDayId]),
  );

  useEffect(() => {
    if (gameInvitations?.response) {
      const updatedResponse = JSON.parse(
        JSON.stringify(gameInvitations?.response?.player_status),
      );
      scrollableTabs.forEach(item => {
        const key = item.label.toLowerCase().replace(' ', '_');
        if (updatedResponse[key] !== undefined) {
          updatedResponse[key] = {
            ...updatedResponse[key],
            label: item?.label,
          };
        }
      });
      setUpdatedGameInvitations({
        ...gameInvitations,
        response: updatedResponse,
      });
    }
  }, [gameInvitations, scrollableTabs]);

  const [showJoinSuccess, setShowJoinSuccess] = useState<boolean>(false);

  const handleScrollableTabPress = (index: number) => {
    setActiveTab(index);
  };

  const getMemberListByTabId = (tabId: number) => {
    const tabsArray = Object.values(updatedGameInvitations?.response || {});
    if (tabId >= Length.length0 && tabId < tabsArray.length) {
      setMemberList(tabsArray[tabId].list);
      setIsInviteListNotPrepared(false);
      return tabsArray[tabId].list;
    } else {
      setMemberList([]);
      setIsInviteListNotPrepared(false);
      return [];
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (updatedGameInvitations?.response) {
        getMemberListByTabId(activeTab);
      }
    }, [activeTab, updatedGameInvitations?.response]),
  );

  const handleInviteFriend = () => {
    push(BRACKET_INVITE_PLAYERS, {
      initialTab: INVITE_FRIENDS_TAB,
      gameId: gameId,
      gameDayId: gameDayId,
    });
  };
  const removePlayer = () => {};

  const renderProfiles = ({ item }) => {
    const userDetails = {
      userName: item?.first_name + ' ' + item?.last_name,
      userId: item?.uuid,
      profileImage: item?.profile_image,
    };
    const isLoggedInUser = userDetails.userId === userData?.uuid;
    if (isLoggedInUser) {
      userDetails.userName = t('Labels.setStatus.You');
    }
    return (
      <ProfileRatingCard
        userDetails={userDetails}
        removePlayer={removePlayer}
        canRemove={showPlayerNameWithIcon}
      />
    );
  };

  const handlePressAccept = useCallback(() => {
    setIsAcceptPressed(true);
    acceptPickupGameRequest(gameId, gameDayId);
  }, [gameId, gameDayId]);

  const handlePressDecline = useCallback(() => {
    setIsDeclinePressed(true);
    rejectPickupGameRequest(gameId, gameDayId);
  }, [gameId, gameDayId]);

  const continueJoinGame = () => {
    setIsInviteAccepted(true);
    setShowJoinSuccess(false);
  };

  useEffect(() => {
    if (requestActionSuccess && isAcceptPressed) {
      setShowJoinSuccess(true);
      getPickupGameData(gameId);
      getPickupGameInvitations(gameId, gameDayId);
    } else if (requestActionSuccess && isDeclinePressed) {
      navigation.goBack();
    }
    return () => {
      dispatch(resetActionStatus());
    };
  }, [requestActionSuccess, isDeclinePressed, isAcceptPressed]);

  const undoJoinGame = () => {
    setIsInviteAccepted(true);
    setShowJoinSuccess(false);
  };
  const ListEmptyComponent = () => {
    return (
      <View style={{ alignItems: 'center' }}>
        <EmptyFriendsIcon fillRule="evenodd" style={styles.emptyFriendsIcon} />
        <View style={bracketBuilderStyles.descriptionText}>
          <Text
            content="Labels.common.notInvitedAnyPlayersDes"
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontMedium1)}
            color={Color.lightWhite}
          />
        </View>
      </View>
    );
  };

  const isInvitable = () => {
    if (isOrganiser || isInviteEnable) {
      return false;
    } else {
      return true;
    }
  };

  useEffect(() => {
    setIsInviteAccepted(isGameAccepted);
  }, [isGameAccepted]);

  const onRefresh = () => {
    setRefreshing(true);
    if (gameId && gameDayId) {
      getPickupGameInvitations(gameId, gameDayId);
      setTimeout(() => {
        setRefreshing(false);
      }, Timeout.Timeout700);
    }
  };

  const isShowTabs =
    updatedGameInvitations &&
    (updatedGameInvitations?.response?.playing?.count > CountInt.count0 ||
      updatedGameInvitations?.response?.not_playing?.count > CountInt.count0 ||
      updatedGameInvitations?.response?.waitlist?.count > CountInt.count0 ||
      updatedGameInvitations?.response?.no_reply?.count > CountInt.count0);

  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      {/* will work on this loader later */}
      {/* {(loading || isInviteListNotPrepared) && (
        <ActivityIndicatorComponent
          style={styles.loaderBg}
          visible={loading || isInviteListNotPrepared}
          withModal={true}
        />
      )} */}
      <View style={styles.buttonContainer}>
        <Button
          width={Percentages.hundred}
          color={Color.chineseBlack}
          title={Buttons.INVITE_PLAYERS}
          disabled={isInvitable()}
          role={isInvitable() ? ButtonRole.default : ButtonRole.primary}
          fontSize={FontSizes.fontMedium3}
          onPress={handleInviteFriend}
          titleStyle={styles.buttonTitleStyle}
          rightImageComponent={<PlusBlack />}
        />
      </View>
      {isInviteListNotPrepared ? (
        <ActivityIndicatorComponent
          visible={isInviteListNotPrepared}
          withModal={false}
        />
      ) : (
        <>
          {!isShowTabs ? <ListEmptyComponent /> : null}
          <Fragment>
            {isShowTabs && updatedGameInvitations?.response && (
              <ScrollableTabs
                tabs={updatedGameInvitations?.response}
                onTabChange={handleScrollableTabPress}
                activeTab={activeTab}
              />
            )}
            {isShowTabs ? (
              <FlatList
                data={memberList}
                extraData={memberList}
                scrollEnabled={true}
                keyExtractor={item => item?.uuid?.toString()}
                renderItem={renderProfiles}
                contentContainerStyle={styles.playerList}
                ListEmptyComponent={<GameListEmptyView tab={activeTab} />}
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColor={Color.white}
                    colors={[Color.white]}
                  />
                }
              />
            ) : null}
          </Fragment>
        </>
      )}
      {!isInviteAccepted && (
        <GameNotAcceptedButton
          handlePressAccept={handlePressAccept}
          handlePressDecline={handlePressDecline}
          isBackBtn={false}
          customStyle={styles.bottomBtnContainer}
        />
      )}
      {showJoinSuccess && (
        <JoinGameSuccessPopup
          onContinue={continueJoinGame}
          isUndoEnable={false}
          undoJoin={undoJoinGame}
        />
      )}
    </CommonSafeAreaView>
  );
};

export default GamesCreated;
