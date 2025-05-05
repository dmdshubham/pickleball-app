import React, { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './styles';
import Button from '@components/Button';
import {
  ButtonRole,
  Percentages,
  Color,
  FontSizes,
  Fonts,
  Steps,
  ToastEnumType,
  Durations,
} from '@constants/common';
import { Buttons, Labels } from '@constants/labels';
import GameCardHeader from '@components/GameCard/GameCardHeader';
import GameCardDetails from '@components/GameCard/GameCardDetails';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC, PlusBlack } from '@assets/images';
import ProfileRatingCard from '@components/ProfileRatingCard';
import WhiteCheck from '@assets/images/WhiteCheck';
import WhiteClock from '@assets/images/WhiteClock';
import { goBack, navigate, push } from '@utils/navUtils';
import * as screens from '../../constants/screens';
import Settings from '@assets/images/settings';
import GamePermissionPopup from './GamePermissionPopup';
import SignUpModal from '@components/SignUpModal';
import { isGuestUser } from '@utils/authRoles';
import { useTranslation } from 'react-i18next';
import { useJoinGame } from '@redux/hooks/useJoinGame';
import { useGameSettings } from './hooks/useGameSettings';
import JoinGameSuccessPopup from './JoinGameSuccessPopup';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import GameInvite from '@screens/GameInvite';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useGameDetail } from '@redux/hooks/useGameDetails';
import { changePlayerObj } from '../../models/playerModel';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { GoingMemberListTypeProps } from './types';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import globalStyles from '@styles/globalStyles';
import { ShowGlobalToast } from '@utils/toastProvider';
import { useFocusEffect } from '@react-navigation/native';
import { changeApiGameObj } from '../../models/gameModel';
import { useRemovePlayer } from '@redux/hooks/useRemovePlayer';
import { Status } from '@enums/ENUM';
import { useGameRequest } from '@redux/hooks/useGameRequest';

const GameInfo = ({ route }) => {
  const [isJoined, setIsJoined] = useState(false);
  const [goingMemberList, setGoingMemberList] = useState<
    GoingMemberListTypeProps[]
  >([]);
  const [invitedMemberList, setInvitedMemberList] = useState([]);
  const [showGamePermissions, setShowGamePermissions] = useState(false);
  const [showJoinSuccess, setShowJoinSuccess] = useState(false);

  const [canInviteOther, setCanInviteOther] = useState(false);
  const [canMsgToAdmin, setCanMsgToAdmin] = useState(false);
  const isGuestLogin = isGuestUser();
  const { gameDetails, gameId, isGameRequest = false } = route?.params;
  const [currentStep, setCurrentStep] = useState<number>(Steps.Step1);
  const { getGameDetail, gameDetailData, loading, resetGameDetail } =
    useGameDetail();
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [isGameRequested, setIsGameRequested] = useState(isGameRequest);
  const [gameCardDetail, setGameCardDetail] = useState(gameDetails);
  const [isOrganiser, setIsOrganiser] = useState(false);
  const { joinGameWithCode, joinGameData } = useJoinGame();
  const { t } = useTranslation();
  const { gamePermission } = useGameSettings();
  const userProps = useUserTrackingProps();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const { removePlayer, removePlayerData } = useRemovePlayer();
  const { accpetGameRequest, rejectGameRequest } = useGameRequest();
  const [isFetchDetail, setIsFetchDetail] = useState<boolean>(false);

  const userDetailToJoin = {
    member_id: userData?.uuid,
    profile_picture: userData?.profile_image,
  };

  useFocusEffect(
    useCallback(() => {
      if ((gameId || gameDetails.id) && !isGuestLogin) {
        getGameDetail(gameId ?? gameDetails.id);
      }
      return () => resetGameDetail();
    }, [isFetchDetail]),
  );

  useEffect(() => {
    if (joinGameData && joinGameData?.id === gameDetails.id) {
      setIsJoined(true);
      if (goingMemberList.some(member => member.member_id != userData?.uuid)) {
        setShowJoinSuccess(true);
        setGoingMemberList(prev => [...prev, userDetailToJoin]);
      }
    }
  }, [joinGameData]);

  useEffect(() => {
    if (gameDetailData) {
      setGoingMemberList(gameDetailData?.players_joined ?? []);
      setInvitedMemberList(gameDetailData?.players_invited ?? []);
      setIsOrganiser(gameDetailData?.is_admin ?? false);
      setCanInviteOther(gameDetailData?.allow_invite_others ?? false);
      setCanMsgToAdmin(gameDetailData?.allow_private_message_admin ?? false);
      setGameCardDetail(changeApiGameObj(gameDetailData));
    }
  }, [gameDetailData]);

  useEffect(() => {
    if (removePlayerData && removePlayerData.status === Status.SUCCESS) {
      setGoingMemberList(goingList =>
        goingList.filter(member => member.member_id != removePlayerData.userId),
      );
    }
  }, [removePlayerData]);

  const checkIfUserJoined = (
    userId: string,
    members: GoingMemberListTypeProps[],
  ) => {
    const isUserJoined = members.some(member => member?.member_id === userId);
    setIsJoined(isUserJoined);
  };

  useEffect(() => {
    checkIfUserJoined(userProps.userId, goingMemberList);
  }, [userProps.userId, goingMemberList]);

  const plusButtonClick = () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      inviteFriends();
    }
  };
  const onBackPress = () => {
    goBack();
    amplitudeTrackEvent(amplitudeEvents.BACK_CLICK, userProps, {
      screenName: screens.GAME_INFO,
    });
  };
  const onJoinPress = () => {
    if (isGuestLogin) {
      setShowSignupModal(true);
    } else {
      joinGameWithCode(gameDetails.joining_code ?? gameCardDetail.joining_code);
      amplitudeTrackEvent(amplitudeEvents.JOIN_GAME, userProps, {
        screenName: screens.GAME_INFO,
        joining_code: gameDetails.joining_code,
      });
    }
  };

  const removePlayerOrSelf = (uuid: string) => {
    removePlayer({ gameId: gameCardDetail.id, player_id: uuid });
  };

  const inviteFriends = () => {
    setCurrentStep(Steps.Step2);
    amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
      screenName: screens.GAME_INFO,
    });
  };

  const renderProfiles = ({ item, index }, isJoinedMember: boolean) => {
    const playerDetail = changePlayerObj(item);
    const isLoggedInUser = playerDetail.userId === userData?.uuid;
    if (isLoggedInUser) {
      playerDetail.userName = t('Labels.setStatus.You');
    }
    const showRemoveOption =
      isSelfOrOrganiser(playerDetail.userId) && isJoinedMember; // TODO: - remove invited player API not ready.
    return (
      <ProfileRatingCard
        userDetails={playerDetail}
        canRemove={showRemoveOption}
        removePlayer={removePlayerOrSelf}
      />
    );
  };

  const isSelfOrOrganiser = (userId: string) => {
    const isSelf = userId === userData?.uuid;
    const isOrganiser = isUserOrganiser();
    if (isSelf && isOrganiser) {
      return false;
    }
    return isSelf || isOrganiser;
  };

  const openGameSettings = () => {
    setShowGamePermissions(true);
    amplitudeTrackEvent(amplitudeEvents.OPEN_GAME_SETTING, userProps, {
      screenName: screens.GAME_INFO,
    });
  };

  const closePopup = () => {
    setShowGamePermissions(false);
    requestGamePermission();
  };
  const requestGamePermission = () => {
    const params = {
      game_id: gameId ?? gameDetails?.id,
      allow_invite_others: canInviteOther,
      allow_private_message_admin: canMsgToAdmin,
    };
    gamePermission(params);
  };
  const isUserOrganiser = () => {
    return isGuestLogin ? false : isOrganiser;
  };

  // Returns bool if player on not member can send invite
  const canUserInviteOther = () => {
    if (isUserOrganiser()) {
      // Game creator
      return true;
    } else {
      if (isJoined && canInviteOther) {
        // Player
        return true;
      } else {
        // Non-player or permission not allowed to player
        return false;
      }
    }
  };

  const onEditGame = () => {
    push(screens.CREATE_NEW_GAME, {
      isEdit: true,
      gameDetails: gameDetailData,
    });
  };

  const organiserSettingsView = () => (
    <View style={styles.organiserView}>
      <View style={styles.leftContainer}>
        <View style={[styles.circle]}>
          <Image
            source={
              userData?.profile_image
                ? { uri: userData?.profile_image }
                : CHAT_USER_DEFAULT_PIC
            }
            style={styles.image}
          />
        </View>
        <Text
          content={'Labels.gameScreen.youAreOrganiser'}
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansMedium}
          style={styles.organiserText}
        />
      </View>
      <TouchableOpacity onPress={openGameSettings}>
        <Settings color={Color.arcticLime} />
      </TouchableOpacity>
    </View>
  );

  const getButtonTitle = () => {
    if (isUserOrganiser()) {
      return Buttons.SendMessage;
    } else if (isJoined) {
      if (canUserInviteOther()) return Buttons.INVITE_FRIENDS;
      else return Labels.homeFeed.Joined;
    } else {
      return Buttons.JOIN;
    }
  };

  const sendMessageToGameGroup = () => {
    if (gameDetails?.channel_url) {
      navigate(screens.GROUP_CHANNEL, {
        channelUrl: gameDetails?.channel_url,
      });
    } else {
      ShowGlobalToast(
        'Alert.cannotAccessTheChannel',
        ToastEnumType.error,
        Durations.High,
        ToastEnumType.modal,
      );
    }
  };

  const onButtonPress = () => {
    if (isUserOrganiser()) {
      sendMessageToGameGroup();
    } else if (isJoined) {
      if (canUserInviteOther()) inviteFriends();
    } else {
      onJoinPress();
    }
  };

  const continueJoinGame = () => {
    setShowJoinSuccess(false);
  };

  const undoJoinGame = () => {
    removePlayerOrSelf(userData?.uuid ?? '');
    setIsJoined(false);
    setShowJoinSuccess(false);
  };

  const _handleInviteBackPress = () => {
    setCurrentStep(Steps.Step1);
  };

  const deleteGameRequest = () => {
    rejectGameRequest(gameCardDetail.id);
    setIsFetchDetail(true);
    setIsJoined(false);
    setIsGameRequested(false);
  };
  const confirmGameRequest = () => {
    accpetGameRequest(gameCardDetail.id);
    setIsFetchDetail(true);
    setIsJoined(true);
    setIsGameRequested(false);
  };

  const viewJoinGameBtn = () => (
    <View style={styles.buttonContainer}>
      <Button
        width={Percentages.percent45}
        title={'Buttons.BACK'}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={onBackPress}
      />
      <View style={styles.buttonGap} />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={getButtonTitle()}
        role={ButtonRole.primary}
        onPress={onButtonPress}
      />
    </View>
  );

  const deleteConfirmGameRqstBtn = () => (
    <View style={styles.buttonContainer}>
      <Button
        width={Percentages.percent45}
        title={Buttons.REJECT}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={deleteGameRequest}
      />
      <View style={styles.buttonGap} />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={Buttons.ACCEPT}
        role={ButtonRole.primary}
        onPress={confirmGameRequest}
      />
    </View>
  );

  const gameInfoUI = () => {
    return (
      <>
        <GameCardHeader item={gameCardDetail} isGameInfoHeader={true} />
        <View style={styles.gameDetailView}>
          {isUserOrganiser() && organiserSettingsView()}
          <GameCardDetails
            item={gameCardDetail}
            canEdit={isUserOrganiser()}
            editGame={onEditGame}
            isPrivateCourt={true}
          />
          <View style={styles.addPlayerView}>
            <Text
              content={'Labels.calendarFeed.Players'}
              fontSize={FontSizes.fontMedium5}
              fontFamily={Fonts.workSansMedium}
            />
            {canUserInviteOther() ? (
              <TouchableOpacity
                style={styles.plusIconView}
                onPress={plusButtonClick}>
                <PlusBlack />
              </TouchableOpacity>
            ) : null}
          </View>
          {loading ? (
            <View style={globalStyles.marginTop24}>
              <ActivityIndicatorComponent withModal={false} visible={loading} />
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.flexRow}>
                <WhiteCheck />
                <Text
                  content={`${t('Labels.gameScreen.Going')} (${goingMemberList.length})`}
                  style={styles.playerCount}
                />
              </View>
              <FlatList
                data={goingMemberList}
                extraData={goingMemberList}
                scrollEnabled={false}
                renderItem={val => renderProfiles(val, true)}
                contentContainerStyle={styles.playerList}
              />
              <View style={styles.flexRow}>
                <WhiteClock />
                <Text
                  content={`${t('Labels.gameScreen.Invited')} (${invitedMemberList.length})`}
                  style={styles.playerCount}
                />
              </View>
              <FlatList
                data={invitedMemberList}
                extraData={invitedMemberList}
                scrollEnabled={false}
                renderItem={val => renderProfiles(val, false)}
                contentContainerStyle={styles.playerList}
              />
              <View style={styles.bottonView} />
            </ScrollView>
          )}
        </View>
        {isGameRequested ? deleteConfirmGameRqstBtn() : viewJoinGameBtn()}
        {showGamePermissions && (
          <GamePermissionPopup
            canInviteOther={canInviteOther}
            canMsgToAdmin={canMsgToAdmin}
            setCanInviteOther={setCanInviteOther}
            setCanMsgToAdmin={setCanMsgToAdmin}
            handleClose={closePopup}
          />
        )}
        {showSignupModal ? (
          <SignUpModal handleClose={() => setShowSignupModal(false)} />
        ) : null}
        {showJoinSuccess ? (
          <JoinGameSuccessPopup
            onContinue={continueJoinGame}
            undoJoin={undoJoinGame}
          />
        ) : null}
      </>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case Steps.Step1:
        return gameInfoUI();
      case Steps.Step2:
        return (
          <GameInvite
            onCreateGroup={() => setCurrentStep(Steps.Step1)}
            onPressCancle={_handleInviteBackPress}
            joiningCode={
              gameDetails.joining_code ?? gameCardDetail.joining_code
            }
            gameId={gameId ?? gameDetails.id}
            invitedMemberList={invitedMemberList}
          />
        );
    }
  };

  return (
    <CommonSafeAreaView style={styles.container}>
      {renderStepContent()}
    </CommonSafeAreaView>
  );
};

export default GameInfo;
