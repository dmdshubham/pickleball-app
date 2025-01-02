import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import {
  BracketBuilderIcon,
  CHAT_USER_DEFAULT_PIC,
  PlusBlack,
} from '@assets/images';
import Settings from '@assets/images/settings';
import WhiteCheck from '@assets/images/WhiteCheck';
import WhiteClock from '@assets/images/WhiteClock';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import GameAcceptButton from '@components/BracketBuilder/UI/Game/GameAcceptButton';
import GameNotAcceptedButton from '@components/BracketBuilder/UI/Game/GameNotAcceptButton';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import ProfileRatingCard from '@components/ProfileRatingCard';
import Text from '@components/Text';
import { Alignment, Color, FontSizes, Fonts, Steps } from '@constants/common';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { RootState } from '@redux/store';
import JoinGameSuccessPopup from '@screens/GameInfo/JoinGameSuccessPopup';
import GameInvite from '@screens/GameInvite';
import globalStyles from '@styles/globalStyles';
import { isGuestUser } from '@utils/authRoles';
import { goBack } from '@utils/navUtils';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';
import * as screens from '../../../constants/screens';
import { goingMemberList } from '../../../data/DummyDataList';
import { changePlayerObj } from '../../../models/playerModel';
import { styles } from './styles';

const PreviewGame = ({ route }) => {
  const isGuestLogin = isGuestUser();
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const loading = false; // Todo we will update it with api call
  const { isGameAccepted = false, isOrganiser = false } = route?.params;

  const [isSettingOpen, setIsSettingOpen] = useState(false);
  const [showJoinSuccess, setShowJoinSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(Steps.Step1);
  const [showSignupModal, setShowSignupModal] = useState(false);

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
      screenName: screens.BRACKET_GAME_PREVIEW,
    });
  };

  const isUserOrganiser = () => {
    return isGuestLogin ? false : isOrganiser;
  };

  const removePlayer = () => {
    // TODO: Remove player logic
  };

  const inviteFriends = () => {
    setCurrentStep(Steps.Step2);
    amplitudeTrackEvent(amplitudeEvents.INVITE_FRIENDS, userProps, {
      screenName: screens.BRACKET_GAME_PREVIEW,
    });
  };

  const openOrganizerSettings = () => {
    setIsSettingOpen(!isSettingOpen);
    amplitudeTrackEvent(amplitudeEvents.OPEN_GAME_SETTING, userProps, {
      screenName: screens.BRACKET_GAME_PREVIEW,
    });
  };

  const canUserInviteOther = () => {
    if (isUserOrganiser()) {
      return true;
    } else {
      return false;
    }
  };

  const handlePressAccept = () => {
    setShowJoinSuccess(true);
  };

  const handlePressDecline = () => {
    setShowJoinSuccess(true);
  };
  const continueJoinGame = () => {
    setShowJoinSuccess(false);
  };

  const undoJoinGame = () => {
    setShowJoinSuccess(false);
  };

  const _handleInviteBackPress = () => {
    setCurrentStep(Steps.Step1);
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
      <TouchableOpacity onPress={openOrganizerSettings}>
        <Settings color={Color.arcticLime} />
      </TouchableOpacity>
    </View>
  );

  const renderProfiles = ({ item, index }) => {
    const playerDetail = changePlayerObj(item);
    const isLoggedInUser = playerDetail.userId === userData?.uuid;
    if (isLoggedInUser) {
      playerDetail.userName = t('Labels.setStatus.You');
    }
    return (
      <ProfileRatingCard
        userDetails={playerDetail}
        canRemove={isOrganiser}
        removePlayer={removePlayer}
      />
    );
  };

  const previewGame = () => {
    return (
      <>
        <View
          style={[
            styles.cardHeaderView,
            {
              backgroundColor: Color.arcticLime,
              justifyContent: Alignment.flex_start,
            },
          ]}>
          <View style={[styles.singlesBatImg, styles.rightMargin]}>
            <BracketBuilderIcon color={Color.arcticLime} />
          </View>
          <Text
            content={t('Labels.brackets.pickupPickleball')}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge2}
            color={Color.chineseBlack}
            style={styles.fontMedium500}
          />
        </View>
        <View style={styles.gameDetailView}>
          {isUserOrganiser() && organiserSettingsView()}
          <View>
            <Text
              content={t('Labels.scramble.scrambleTitle')}
              fontSize={FontSizes.fontLarge6}
              fontFamily={Fonts.workSansMedium}
              style={styles.fontMedium500}
            />
            <View style={styles.descriptionContainer}>
              <Text
                content={'Tournament A'} //Todo we will update it with api data of game name, so for the time been not taking from local.
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                style={styles.fontMedium500}
              />
              <Text
                content={'• Age: any'} //Todo we will update it with api data of game name, so for the time been not taking from local.
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                style={styles.fontMedium500}
              />
              <Text
                content={' • MD: 3.0'} //Todo we will update it with api data of game name, so for the time been not taking from local.
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.workSansMedium}
                style={styles.fontMedium500}
              />
            </View>
          </View>
          <View style={styles.addPlayerView}>
            <Text
              content={'Labels.gameScreen.Player'}
              fontSize={FontSizes.fontMedium5}
              fontFamily={Fonts.workSansMedium}
              style={styles.fontMedium500}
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
            <ScrollView>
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
                renderItem={renderProfiles}
                contentContainerStyle={styles.playerList}
              />
              <View style={styles.flexRow}>
                <WhiteClock />
                <Text
                  content={`${t('Labels.gameScreen.Invited')} (${goingMemberList.length})`}
                  style={styles.playerCount}
                />
              </View>
              <FlatList
                data={goingMemberList}
                extraData={goingMemberList}
                scrollEnabled={false}
                renderItem={renderProfiles}
                contentContainerStyle={styles.playerList}
              />
              <View style={styles.bottonView} />
            </ScrollView>
          )}
        </View>

        {isGameAccepted ? (
          <GameAcceptButton
            onBackPress={onBackPress}
            handleInviteFriend={plusButtonClick}
          />
        ) : (
          <GameNotAcceptedButton
            handlePressAccept={handlePressAccept}
            handlePressDecline={handlePressDecline}
            onBackPress={onBackPress}
          />
        )}

        {showJoinSuccess && (
          <JoinGameSuccessPopup
            onContinue={continueJoinGame}
            undoJoin={undoJoinGame}
          />
        )}
      </>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case Steps.Step1:
        return previewGame();
      case Steps.Step2:
        return (
          <GameInvite
            onCreateGroup={() => setCurrentStep(Steps.Step1)}
            onPressCancle={_handleInviteBackPress}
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

export default PreviewGame;
