import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Pressable, StatusBar, View } from 'react-native';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import Chips from '@components/Chips';
import CommonAlertModal from '@components/CommonAlertModal';
import Text from '@components/Text';
import {
  CountInt,
  DateFormat,
  ExpireLinkInTwoDays,
  FlexDirection,
  Fonts,
  FontSizes,
  Spacing,
  Timeout,
} from '@constants/common';
import { isiOS } from '@constants/platform';
import { BehaviourType, InviteTabs, Status } from '@enums/ENUM';
import {
  useFocusEffect,
  useIsFocused,
  useRoute,
} from '@react-navigation/native';
import { useGameInvite } from '@redux/hooks/useGameInvite';
import { useGetPickupGameDetails } from '@redux/hooks/useGetPickupGameDetails';
import { useTinyUrl } from '@redux/hooks/useTinyUrl';
import { clearShareUrl } from '@redux/reducers/tinyUrlSlice';
import { RootState } from '@redux/store';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { rf } from '@utils/commonUtils';
import { goBack, navigate, push, replace } from '@utils/navUtils';
import moment from 'moment';
import { useDispatch, useSelector } from 'react-redux';
import {
  gameInviteTabs,
  PickupGameLink,
  UserProfileLink,
} from '../../../data/DummyDataList';
import InviteTabSwitcher from './InviteTabSwitcher';
import { createStyles } from './style';
import QrCodeModal from './QrCodeModal';
import { Buttons, Labels } from '@constants/labels';
import {
  BRACKET_INVITE_PLAYERS,
  BRACKET_PICKUP_PICKLEBALL,
  GAME_DETAILS,
  GAME_INVITE_PLAYER,
  GAME_TIER,
  HOME_FEED,
  INVITE_FRIENDS_TAB,
  INVITE_SUCCESS,
  MANAGE_INVITES,
  SCRAMBLE_BASIC_INFO,
} from '@constants/screens';
import { getGetInvitedList } from './ManageInvites/hooks/getGetInvitedList';
import { getGetGroupsList } from './ManageInvites/hooks/getGetGroupsList';
import { resetData } from './reducers/inviteMembersSlice';
import Header from '@components/Header';
import { intiveTier1 } from '../GameTier/reducers/intiveTierSlice';

const InviteFriendsGroupContact = () => {
  const { t } = useTranslation();
  const route = useRoute();

  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  const [chipsData, setChipsData] = useState(gameInviteTabs);
  const [alertModal, setAlertModal] = useState(false);

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const userName = `${userData?.first_name} ${userData?.last_name}`;

  const dispatch = useDispatch();
  const {
    initialTab,
    gameId,
    gameDayId,
    ScreenTitle = Buttons.INVITE_PLAYERS,
    heading,
    tierId,
  } = route.params as {
    initialTab: string;
    gameId: string;
    gameDayId: string;
    ScreenTitle: string;
    heading: string;
    tierId?: string;
  };

  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isQrInvite, setIsQrInvite] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState(initialTab);
  const { generateTinyUrl, shareUrl } = useTinyUrl();

  const { totalCount: totalCountInvite } = getGetInvitedList();
  const { totalCount: totalCountGroups } = getGetGroupsList();
  const [totalSelectedCount, setTotalSelectedCount] = useState(0);
  const [saveInvite, setSaveInvite] = useState(false);

  useEffect(() => {
    setTotalSelectedCount(totalCountInvite + totalCountGroups);
  }, [totalCountInvite, totalCountGroups]);

  const {
    joinGameStatus,
    loading: inviteLoading,
    pickupGameInviteFriendWithQRScan,
    scanQrResponse,
  } = useGameInvite();

  useFocusEffect(
    useCallback(() => {
      if (joinGameStatus === Status.SUCCESS) {
        setIsQrModalOpen(false);
        setShowSuccessModal(true);
      }
    }, [joinGameStatus]),
  );

  useEffect(() => {
    setSelectedTab(initialTab);
  }, [initialTab]);

  const _handleQRCodeScan = useCallback((val: string) => {
    const linkId = val?.replace(UserProfileLink, '');
    pickupGameInviteFriendWithQRScan({
      gameId,
      friends_id: linkId,
      gameDayId: gameDayId,
    });
  }, []);

  const { getPickupGameData, pickupGameData } = useGetPickupGameDetails();

  useEffect(() => {
    if (gameId) {
      getPickupGameData(gameId);
    }
  }, [gameId]);

  const gameStartDate = moment(
    pickupGameData?.pickup_game.date_time_start,
  ).format(DateFormat.MMM_DD_YYYY);

  const handleJoinFriendSuccess = () => {
    setShowSuccessModal(false);
    goBack();
  };

  useEffect(() => {
    if (shareUrl && isQrInvite) {
      setIsQrModalOpen(true);
    }
  }, [shareUrl, isQrInvite]);

  const onPressShare = async () => {
    setIsQrInvite(true);
    generateTinyUrl({
      url: `${PickupGameLink}${gameId}&gameDayId=${gameDayId}&invited_by=${userData?.uuid}`,
      expire: ExpireLinkInTwoDays,
    });
  };
  const handleCloseModal = () => {
    setIsQrModalOpen(false);
    setIsQrInvite(false);
    dispatch(clearShareUrl());
  };

  const handleClickTab = item => {
    setSelectedTab(item?.id);
  };

  const {
    data: updateData,
    loading,
    error,
  } = useSelector((state: RootState) => state?.reducer?.inviteMembersSlice);

  const handleAddPlayer = () => {
    navigate(GAME_INVITE_PLAYER, {
      heading: heading,
      tierId: tierId,
      gameId: gameId,
    });
  };

  useEffect(() => {
    setChipsData([
      {
        id: CountInt.count1,
        label: inviteLoading
          ? InviteTabs.Selected
          : `${InviteTabs.Selected} (${totalSelectedCount || CountInt.count0})`,
        route: InviteTabs.Selected,
      },
      {
        id: CountInt.count2,
        label: InviteTabs.Pickleballcom,
        route: InviteTabs.Pickleballcom,
      },
      { id: CountInt.count3, label: InviteTabs.Phone, route: InviteTabs.Phone },
      {
        id: CountInt.count4,
        label: InviteTabs.FrequentPlayers,
        route: InviteTabs.FrequentPlayers,
      },
      {
        id: CountInt.count5,
        label: InviteTabs.Friends,
        route: InviteTabs.Friends,
      },
      {
        id: CountInt.count6,
        label: InviteTabs.PrivateGroups,
        route: InviteTabs.PrivateGroups,
      },
    ]);
  }, [totalSelectedCount, inviteLoading]);
  const isFocused = useIsFocused();
  useEffect(() => {
    dispatch(resetData());
  }, [isFocused]);
  useEffect(() => {
    if (updateData) {
      setAlertModal(true);
    }
    // return () => {
    //   dispatch(resetData());
    // };
  }, [updateData]);
  const closeModal = () => {
    setAlertModal(false);
    dispatch(resetData());
  };

  const handleContinue = () => {
    if (route.params.isPrivet) {
      replace(GAME_TIER, {
        name: pickupGameData?.pickup_game.name,
        gameId: route?.params?.gameId,
        isShowSuccessScreen: route.params?.fromCreateGame ? true : false,
      });
    } else if (route.params.routeFrom === GAME_DETAILS) {
      dispatch(intiveTier1(route?.params?.gameId));
      goBack();
    } else {
      dispatch(intiveTier1(route?.params?.gameId));
      push(INVITE_SUCCESS, {
        gameId: route?.params?.gameId,
        gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid
          ? pickupGameData?.upcoming_game_days?.[0]?.uuid
          : pickupGameData?.past_game_days?.[0]?.uuid,
        categoryId: pickupGameData?.pickup_game?.category_id,
        organizer: true,
      });
    }
  };
  const handleSkip = () => {
    if (route.params?.fromCreateGame) {
      push(INVITE_SUCCESS, {
        gameId: route?.params?.gameId,
        gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid
          ? pickupGameData?.upcoming_game_days?.[0]?.uuid
          : pickupGameData?.past_game_days?.[0]?.uuid,
        categoryId: pickupGameData?.pickup_game?.category_id,
        organizer: true,
      });
    } else {
      navigate(BRACKET_PICKUP_PICKLEBALL, {
        screen: GAME_DETAILS,
        params: {
          gameId: route?.params?.gameId,
          isOrganizer: true,
          gameDayId: pickupGameData?.upcoming_game_days?.[0]?.uuid,
          categoryId: pickupGameData?.pickup_game?.category_id,
        },
      });
    }
  };

  return (
    <View style={[globalStyles.flex1, globalStyles.marginBottom16]}>
      {inviteLoading && (
        <ActivityIndicatorComponent withModal={true} visible={inviteLoading} />
      )}
      <KeyboardAvoidingView
        style={globalStyles.flex1}
        behavior={isiOS ? BehaviourType.PADDING : BehaviourType.HEIGHT}>
        <StatusBar />
        <View style={styles.container}>
          <Header
            title="Buttons.BACK"
            goBack={() => {
              route?.params?.fromCreateGame
                ? navigate(SCRAMBLE_BASIC_INFO, {
                  isEdit: true,
                  gameId: route?.params?.gameId,
                  routeFrom: BRACKET_INVITE_PLAYERS
                })
                : route?.params?.fromHomeScreen
                  ? navigate(HOME_FEED)
                  : goBack();
            }}
          />
          <View style={[styles.headingContainer, styles.rowWiseContainer]}>
            <Text style={styles.headerTitle} content={ScreenTitle} />
            <Pressable onPress={() => handleAddPlayer()}>
              <Text
                style={styles.addPlayerText}
                content={'Labels.brackets.invitePlayerManually'}
              />
            </Pressable>
          </View>
          <Text
            style={[styles.headerTitle, { marginLeft: Spacing.medium4 }]}
            content={heading}
          />

          <View style={styles.headerStyle}>
            <Chips
              activeTab={selectedTab}
              handleClick={handleClickTab}
              data={chipsData}
            />
          </View>

          <InviteTabSwitcher
            selectedTab={selectedTab}
            userId={userData?.uuid}
            gameId={gameId}
            gameDayId={gameDayId}
            tierId={tierId}
            saveInvite={saveInvite}
            handleContinue={handleContinue}
            handleSkip={handleSkip}
            setAlertModal={setAlertModal}
            alertModal={alertModal}
          />
          <CommonAlertModal
            showBlurBackground
            isSheetVisible={alertModal}
            filledButtonTitle={'Buttons.YES_ADD_MORE'}
            transparentButtonTitle={'Buttons.NO_IM_DONE'}
            setSheetVisible={setAlertModal}
            content={'Labels.gameInvite.playersAddedsuccessfully'}
            onPressFilledButton={() => {
              closeModal();
            }}
            contentStyle={[
              {
                fontFamily: Fonts.workSansSemiBold,
                fontSize: FontSizes.fontMedium3,
              },
            ]}
            buttonTitleStyle={[
              {
                fontFamily: Fonts.workSansMedium,
                fontSize: FontSizes.fontMedium1,
              },
            ]}
            transparentButtonTitleStyle={[
              {
                fontFamily: Fonts.workSansMedium,
                fontSize: FontSizes.fontMedium1,
              },
            ]}
            onPressTransparentButton={() => {
              closeModal();
              setTimeout(() => {
                if (
                  route.params.isPrivet ||
                  route.params?.routeFrom === 'gameTier'
                ) {
                  replace(GAME_TIER, {
                    name: pickupGameData?.pickup_game.name,
                    gameId: route?.params?.gameId,
                    isShowSuccessScreen: route.params?.fromCreateGame
                      ? true
                      : false,
                  });
                } else {
                  setSelectedTab(CountInt.count1);
                }
              }, Timeout.timeout500);
            }}
            isCloseButton={true}
            children={
              <Text
                fontSize={FontSizes.fontMedium1}
                fontFamily={Fonts.interRegular}
                style={globalStyles.marginTop16}
                content={'Labels.gameInvite.WouldYouLikeContinue'}
              />
            }
            isInvitePlayer={true}
          />
          {/* <View style={[globalStyles.flex1]}>
            <InviteTopTab
              initialTab={initialTab}
              gameId={gameId}
              gameDayId={gameDayId}
            />
          </View> */}

          <QrCodeModal
            modalVisible={isQrModalOpen}
            handleClose={() => handleCloseModal()}
            gameId={gameId}
            gameDayId={gameDayId}
            shareUrl={shareUrl}
            onScanQRCode={_handleQRCodeScan}
            shareMessage={`${t('ShareTexts.gameInviteShare', { userName: userName })}`}
          />
          <CommonAlertModal
            setSheetVisible={val => setShowSuccessModal(val)}
            buttonDirection={FlexDirection.column}
            hideTransparentButton
            showBlurBackground
            isSheetVisible={showSuccessModal}
            onPressFilledButton={handleJoinFriendSuccess}
            content={t('Labels.brackets.addedUserToGame', {
              userName: `${scanQrResponse?.first_name} ${scanQrResponse?.last_name}`,
            })}>
            <Text
              fontFamily={Fonts.sfProRegular}
              fontSize={rf(FontSizes.fontMedium1)}
              content={gameStartDate + ' ' + pickupGameData?.pickup_game.name}
            />
          </CommonAlertModal>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default InviteFriendsGroupContact;
