import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { isGuestUser } from '@utils/authRoles';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useGetAvailableTime } from '@screens/ProfileAvailability/hooks/useGetAvailableTime';
import { useSchedule } from '@redux/hooks/useSchedule';
import HomeFeedNew from './HomeFeedNew';
import { useTheme } from '@styles/theme/ThemeProvider';
import InviteGameLinkModal from '@components/InviteGameLinkModal';
import { AppDispatch, RootState } from '@redux/store';
import {
  joinPickupGame,
  setShowInviteAcceptModal,
  setShowGuestInviteModal,
  setShowInvitedGameInfo,
} from '@redux/reducers/bracketsSlice';
import { createStyles } from './styles';
import { GAME_DETAILS, GAME_INVITE_GUEST } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { BracketBuilderEnum, Status } from '@enums/ENUM';
import { setPickupGameDetailData } from '@redux/reducers/getPickupGameDetailsSlice';
import { Timeout } from '@constants/common';
import GameInviteGuest from '@screens/BracketBuilder/GameInviteGuest';

const HomeFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { getStatus } = useUserStatus();
  const { getData } = useGetAvailableTime();
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const { getUserDetailAPI } = useGetUserDetails();
  const { clearScheduleData } = useSchedule();
  const isFocused = useIsFocused();
  const isGuestLogin = isGuestUser();
  const { showInviteAcceptModal, showGuestInviteModal, inviteGameLinkInfo } = useSelector(
    (state: RootState) => state.reducer.bracketGame,
  );
  const [showAcceptLoading, setShowAcceptLoading] = useState<boolean>(false);

  useEffect(() => {
    clearScheduleData();
    if (!isGuestLogin) {
      getStatus();
      getData(); // get availability
    }
  }, []);

  useEffect(() => {
    if (!isGuestLogin) {
      getUserDetailAPI();
    }
  }, [isFocused]);

  const _handleRegisterClose = useCallback(() => {
    dispatch(setShowGuestInviteModal(false));
  }, [dispatch]);

  const _handleAcceptInvite = useCallback(() => {
    if (inviteGameLinkInfo) {
      setShowAcceptLoading(true);
      dispatch(setShowInviteAcceptModal(false));
      dispatch(
        joinPickupGame({
          gameId: inviteGameLinkInfo?.gameId,
          gameDayId: inviteGameLinkInfo?.gameDayId,
          invitedBy: inviteGameLinkInfo?.inviteBy,
        }),
      )
        .then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            dispatch(setShowInvitedGameInfo(null));
            dispatch(setPickupGameDetailData(null));
            setTimeout(() => {
              navigate(GAME_DETAILS, {
                gameId: inviteGameLinkInfo?.gameId,
                isOrganizer: false,
                gameDayId: inviteGameLinkInfo?.gameDayId,
                routeFrom: BracketBuilderEnum.InviteCard,
              });
            }, Timeout.timeout150);
          }
        })
        .finally(() => setShowAcceptLoading(false));
    }
  }, [dispatch, inviteGameLinkInfo]);

  return (
    <CommonSafeAreaView>
      <View style={styles.container}>
        <HomeFeedNew />
      </View>
      <InviteGameLinkModal
        showBlurBackground
        disableOutsideClick
        onRequestClose={() => {
          dispatch(setShowInviteAcceptModal(false));
          dispatch(setShowInvitedGameInfo(null));
          dispatch(setPickupGameDetailData(null));
        }}
        isVisible={showInviteAcceptModal}
        onPressAccept={_handleAcceptInvite}
        onPressDecline={() => {
          dispatch(setShowInviteAcceptModal(false));
          dispatch(setShowInvitedGameInfo(null));
          dispatch(setPickupGameDetailData(null));
        }}
        inviteGameLinkInfo={inviteGameLinkInfo}
        acceptLoading={showAcceptLoading}
      />
      <GameInviteGuest
        inviteGameLinkInfo={inviteGameLinkInfo}
       isVisible={showGuestInviteModal} 
       onRequestClose={_handleRegisterClose} 
       />
    </CommonSafeAreaView>
  );
};

export default HomeFeed;
