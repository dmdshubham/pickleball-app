/* eslint-disable complexity */
import { useEffect, useState } from 'react';
import { Linking } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { navigate, reset } from '@utils/navUtils';
import { setToken } from '@utils/storageUtils';
import { ShowGlobalToast } from '@utils/toastProvider';
import { CountInt, Durations, Timeout, ToastEnumType } from '@constants/common';
import { errorMessage } from '@constants/errorMessage';
import * as screens from '@constants/screens';
import {
  authUser,
  guestWithTokenUser,
  unAuthUser,
} from '@redux/reducers/authRoles';
import { setUserToken } from '@redux/reducers/authStackSlice';
import { emailVerification } from '@redux/reducers/emailVerificationSlice';
import { joinGame } from '@redux/reducers/joinGameSlice';
import { joinGroup } from '@redux/reducers/joinGroupSlice';
import { BracketBuilderEnum, DeepLinkType, Status } from '@enums/ENUM';
import { changeApiGameObj } from '../../models/gameModel';
import {
  CourtInviteLink,
  GameInviteLink,
  GroupInviteLink,
} from '../../data/DummyDataList';
import { SIGNUP_EMAIL } from '@constants/screens';
import { joinCourtById } from '@redux/reducers/courtsSlice';
import useJoinGameViaLink from './useJoinGameViaLink';
import { connectByFriendsRequest } from '@redux/reducers/connectByFriendRequestSlice';
import { ManualFriendInviteLink } from '@screens/UserProfile/reducers/manualFriendInviteLinkSlice';
import {
  setShowGuestInviteModal,
  setShowInviteAcceptModal,
  setInvitedGameInfo,
  getSingleGameDayDetails,
  setShowInviteLinkIndicator,
} from '@redux/reducers/bracketsSlice';
import { useGetPickupGameDetails } from './useGetPickupGameDetails';
import { Labels } from '@constants/labels';
import { isGuestTokenUser, isGuestUser } from '@utils/authRoles';
import { getGetInvitedList } from '@screens/BracketBuilder/Invite/ManageInvites/hooks/getGetInvitedList';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { GameDayTypeProps } from '@screens/BracketBuilder/types';

export const useDeepLinkHandler = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { userDetails, error } = useSelector(
    (state: RootState) => state.reducer.emailVerification,
  );
  const { pickupGameDetails, setPickupGameDetailData } =
    useGetPickupGameDetails();
  const [isDeepLinkTriggered, setIsDeepLinkTriggered] = useState(false);
  const [secretId, setSecretId] = useState<string | null>(null);
  const { joinPickupGame } = useJoinGameViaLink();
  const isGuestLogin = isGuestUser();
  const isGuestTokenLogin = isGuestTokenUser();
  const { manualInvitedGuestLogin } = getGetInvitedList();
  const { getUserDetailAPI } = useGetUserDetails();
  const extractToken = (url: string): string | null => {
    try {
      const queryString = url.split('?')[CountInt.count1];
      if (!queryString) {
        throw new Error(errorMessage.NO_QUERY_STRING);
      }

      const params = queryString.split('&');
      for (const param of params) {
        const [key, value] = param.split('=');
        if (key === 'secret') {
          return value;
        }
      }
      return null;
    } catch (error) {
      console.error(error);
      setIsDeepLinkTriggered(false);
      return null;
    }
  };

  const handleDeepLink = async (url0: string) => {
    const url = decodeURIComponent(url0);
    const queryString = url.split('?')[CountInt.count1];
    const params = queryString
      ?.split('&')
      .reduce<Record<string, string>>((acc, param) => {
        const [key, value] = param?.split('=');
        if (key) {
          acc[key] = value;
        }
        return acc;
      }, {});
    if (url.includes(DeepLinkType.validateEmail)) {
      const token = extractToken(url);
      token && dispatch(emailVerification(token));
    } else if (url.startsWith(GameInviteLink)) {
      const gameJoinCode = url.replace(GameInviteLink, '');
      dispatch(joinGame(gameJoinCode)).then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          if (
            response?.payload?.response &&
            response?.payload?.response?.message
          ) {
            navigate(screens.GAME_INFO, {
              gameDetails: changeApiGameObj(response?.payload?.response?.game),
            });
            ShowGlobalToast(
              response?.payload?.response?.message,
              ToastEnumType.success,
            );
          } else {
            navigate(screens.GAME_INFO, {
              gameDetails: changeApiGameObj(response?.payload?.response),
            });
            ShowGlobalToast(
              'Labels.gameScreen.gameJoined',
              ToastEnumType.success,
            );
          }
        } else if (response?.payload?.status === Status.STATUS409) {
          ShowGlobalToast(
            'Alert.memberAlreadyExists',
            ToastEnumType.error,
            Durations.Intermidiate,
            ToastEnumType.modal,
          );
        }
      });
    } else if (url.startsWith(GroupInviteLink)) {
      const groupJoinCode = url.replace(GroupInviteLink, '');
      dispatch(joinGroup(groupJoinCode)).then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          ShowGlobalToast('Alert.groupJoinedMessage', ToastEnumType.success);
        } else if (response?.payload?.status === Status.STATUS409) {
          ShowGlobalToast(
            'Alert.memberAlreadyExists',
            ToastEnumType.error,
            Durations.Intermidiate,
            ToastEnumType.modal,
          );
        }
      });
    } else if (params?.op === DeepLinkType.forgotPassword) {
      const secret = params?.secret;
      if (secret) {
        setSecretId(secretId);
        navigate(screens.SIGNUP_PASSWORD, {
          changePassword: true,
          secret: secret,
        });
      }
    } else if (url.includes(DeepLinkType.courtDetail)) {
      const idMatch = url.match(/id=([^&]+)/);
      if (idMatch && idMatch[CountInt.count1]) {
        navigate(screens.COURT_INFO, {
          courtId: idMatch[CountInt.count1],
          isFavorite: true,
        });
      }
    } else if (url.includes(DeepLinkType.userProfile)) {
      const idMatch = url.match(/id=([^&]+)/);
      if (idMatch && idMatch[CountInt.count1]) {
        navigate(screens.USER_PROFILE, { userId: idMatch[CountInt.count1] });
      }
    } else if (url.includes(DeepLinkType.joinCourt)) {
      const courtJoinCode = url.replace(CourtInviteLink, '');
      dispatch(joinCourtById(courtJoinCode)).then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          ShowGlobalToast(response.payload?.message, ToastEnumType.success);
        }
      });
    } else if (url.includes(DeepLinkType.pickupGame)) {
      const gameIdMatch = url.match(/gameId=([^&]+)/);
      const gameDayIdMatch = url.match(/gameDayId=([^&]+)/);
      const invitedByMatch = url.match(/invited_by=([^&]+)/);

      const gameId = gameIdMatch?.[CountInt.count1];
      const gameDayId = gameDayIdMatch?.[CountInt.count1];
      const invitedBy = invitedByMatch?.[CountInt.count1];
      if (gameId && gameDayId && invitedBy) {
        dispatch(
          joinPickupGame({
            gameId: gameId,
            gameDayId: gameDayId,
            invitedBy: invitedBy,
          }),
        ).then(res => {
          if (res.meta.requestStatus === Status.FULLFILLED) {
            ShowGlobalToast(
              'Labels.toast.pickupGameJoinedStatus',
              ToastEnumType.success,
              Timeout.timeout2Sec,
            );
            navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
              screen: screens.GAME_DETAILS,
              params: {
                gameId: gameId,
                isOrganiser: false,
                gameDayId: gameDayId,
              },
            });
          }
        });
      }
    } else if (url?.includes(DeepLinkType.connectFriendByToken)) {
      const token = url?.split('token=')[1];
      dispatch(connectByFriendsRequest(token)).then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          navigate(screens.USER_PROFILE_NAVIGATOR, {
            screen: screens.PENDING_INVITE,
          });
          ShowGlobalToast(ToastEnumType.success);
        } else if (response?.payload?.status === Status.STATUS409) {
          ShowGlobalToast(
            'Alert.memberAlreadyExists',
            ToastEnumType.error,
            Durations.Intermidiate,
            ToastEnumType.modal,
          );
        }
      });
    } else if (url.includes(DeepLinkType.manualFriendRequest)) {
      // Manual Friend Invite Link
      const playerIdMatch = url.match(/id=([^&]+)/);
      const playerId = playerIdMatch?.[CountInt.count1];
      const shareSecretMatch = url.match(/secret=([^&]+)/);
      const shareSecret = shareSecretMatch?.[CountInt.count1] ?? '';
      const params = {
        secret: shareSecret,
      };
      dispatch(ManualFriendInviteLink(params)).then(response => {
        if (response?.meta?.requestStatus === Status.FULLFILLED) {
          if (playerId) {
            navigate(screens.USER_PROFILE_OTHER, {
              userId: playerId,
            });
          }
        }
      });
    } else if (url.includes(DeepLinkType.gameShare)) {
      const gameIdMatch = url.match(/game_id=&?([^&]+)/);
      const gameDayIdMatch = url.match(/game_day_id=([^&]+)/);
      const gameId = gameIdMatch?.[CountInt.count1];
      const gameDayId = gameDayIdMatch?.[CountInt.count1];
      if (gameId && gameDayId) {
        dispatch(setShowInviteLinkIndicator(true));
        dispatch(
          getSingleGameDayDetails({
            gameDayId: gameDayId,
            gameId: gameId,
          }),
        )
          .then(res => {
            if (res.meta.requestStatus === Status.FULLFILLED) {
              let response = res.payload as GameDayTypeProps;
              const isGameDayInvite = response?.is_game_day_invite;
              if (isGuestLogin && !isGuestTokenLogin) {
                dispatch(setShowGuestInviteModal(true));
              } else {
                navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
                  screen: screens.GAME_DETAILS,
                  params: {
                    gameId: gameId,
                    isOrganiser: false,
                    gameDayId: gameDayId,
                    routeFrom: DeepLinkType.gameShare,
                    isGameDayInvite: isGameDayInvite,
                  },
                });
              }
            }
          })
          .finally(() => dispatch(setShowInviteLinkIndicator(false)));
      }
    } else if (url.includes(DeepLinkType.gameInvite)) {
      const gameIdMatch = url.match(/game_id=&?([^&]+)/);
      const gameDayIdMatch = url.match(/game_day_id=([^&]+)/);
      const invitedByMatch = url.match(/invited_by=([^&]+)/);
      const inviterNameMatch = url.match(/inviter_name=([^&]+)/);
      const userIdMatch = url.match(/userid=([^&]+)/);

      const gameId = gameIdMatch?.[CountInt.count1];
      const gameDayId = gameDayIdMatch?.[CountInt.count1];
      const invitedBy = invitedByMatch?.[CountInt.count1];
      const inviterName = inviterNameMatch?.[CountInt.count1];
      const userId = userIdMatch?.[CountInt.count1]; // only for manual invite sms/mail link

      if (userId) {
        manualInvitedGuestLogin(userId, async userDetails => {
          if (userDetails?.token) {
            await setToken(userDetails?.token ?? null);
            dispatch(setUserToken(userDetails?.token ?? null));
            dispatch(guestWithTokenUser());
            getUserDetailAPI();
          }
          setTimeout(() => {
            dispatch(setShowInviteAcceptModal(true));
          }, Timeout.timeout1Sec);
        });
      }
      if (gameId && gameDayId && invitedBy && inviterName) {
        dispatch(setShowInviteLinkIndicator(true));
        dispatch(pickupGameDetails(gameId))
          .then(pickupRes => {
            if (pickupRes.meta.requestStatus === Status.FULLFILLED) {
              const isOrganizer =
                pickupRes?.payload?.organizer?.organizer_uuid === invitedBy
                  ? true
                  : false;
              setPickupGameDetailData(pickupRes?.payload);
              dispatch(
                getSingleGameDayDetails({
                  gameDayId: gameDayId,
                  gameId: gameId,
                }),
              )
                .then(res => {
                  if (res.meta.requestStatus === Status.FULLFILLED) {
                    let response = res.payload as GameDayTypeProps;
                    const userStatus = response?.user_status;
                    if (
                      userStatus === '' ||
                      userStatus === BracketBuilderEnum.PENDING
                    ) {
                      const inviteGameInfo = {
                        gameDayId: gameDayId,
                        gameId: gameId,
                        inviteBy: invitedBy,
                        inviterName: decodeURIComponent(inviterName),
                        isGameDayInvite: true,
                        gameStartTime: response.StartTime,
                      };
                      dispatch(setInvitedGameInfo(inviteGameInfo));
                      if (isGuestLogin && !isGuestTokenLogin) {
                        dispatch(setShowGuestInviteModal(true));
                      } else {
                        dispatch(setShowInviteAcceptModal(true));
                      }
                    } else {
                      navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
                        screen: screens.GAME_DETAILS,
                        params: {
                          gameId: gameId,
                          isOrganizer: isOrganizer,
                          gameDayId: gameDayId,
                          routeFrom: DeepLinkType.gameShare,
                        },
                      });
                    }
                  }
                })
                .finally(() => dispatch(setShowInviteLinkIndicator(false)));
            }
          })
          .finally(() => dispatch(setShowInviteLinkIndicator(false)));
      }
    } else if (url.includes(DeepLinkType.exploreGame)) {
      // For delete game notification
      navigate(screens.GAME_FEED);
      setTimeout(() => {
        navigate(screens.EXPLORE_FEED, {
          tabName: Labels.exploreScreen.Games,
        });
      }, Timeout.timeout0);
    } else if (url.includes(DeepLinkType.fullGameInvite)) {
      const gameIdMatch = url.match(/game_id=&?([^&]+)/);
      const gameDayIdMatch = url.match(/game_day_id=([^&]+)/);
      const isGameDayInviteMatch = url.match(/is_game_day_invite=([^&]+)/);

      const gameId = gameIdMatch?.[CountInt.count1];
      const gameDayId = gameDayIdMatch?.[CountInt.count1];
      const isGameDayInvite = isGameDayInviteMatch?.[CountInt.count1];
      if (gameId && gameDayId && isGameDayInvite) {
        const isGameDayInviteBoolean =
          isGameDayInvite === 'true' ? true : false;
        navigate(screens.BRACKET_PICKUP_PICKLEBALL, {
          screen: screens.GAME_DETAILS,
          params: {
            gameId: gameId,
            isOrganizer: false,
            gameDayId: gameDayId,
            isGameDayInvite: isGameDayInviteBoolean,
            routeFrom: BracketBuilderEnum.InviteCard,
          },
        });
      }
    } else if (url.includes(DeepLinkType.newSignUp)) {
      reset(screens.LOGIN_WELCOME);
      dispatch(unAuthUser());
    } else if (url.includes(DeepLinkType.matchResults)) {
      const gameIdMatch = url.match(/game_id=([^&]+)/);
      const gameDayIdMatch = url.match(/game_day_id=([^&]+)/);
      const isOrganizerMatch = url.match(/is_organiser=([^&]+)/);

      const gameId = gameIdMatch?.[CountInt.count1];
      const gameDayId = gameDayIdMatch?.[CountInt.count1];
      const isOrganizer = isOrganizerMatch?.[CountInt.count1];
      navigate(screens.PICKUP_CREATED_GAMES, {
        gameId: gameId,
        isOrganiser: isOrganizer,
        gameDayId: gameDayId || '',
      });
    } else {
      return;
    }
  };

  useEffect(() => {
    const handleInitialLink = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();
        if (initialUrl) {
          handleDeepLink(initialUrl);
        }
      } catch (error) {}
    };
    const handleLinkEvent = (event: { url: string }) =>
      handleDeepLink(event.url);
    handleInitialLink();
    const subscription = Linking.addEventListener('url', handleLinkEvent);
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    const navigationSuccessScreen = async () => {
      if (userDetails?.token) {
        await setToken(userDetails?.token);
        dispatch(setUserToken(userDetails?.token));
        dispatch(authUser());
        navigate(screens.LOGIN_SUCCESS);
      } else if (error && !isDeepLinkTriggered) {
        dispatch(unAuthUser());
        navigate(SIGNUP_EMAIL);
      }
    };

    navigationSuccessScreen();
  }, [userDetails?.token, error, isDeepLinkTriggered]);

  return { secretId, handleDeepLink };
};
