import React, { useEffect, useState } from 'react';
import { TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import ActionButtonCard from './ActionButtonCard';
import {
  ActionCloseIcon,
  CreateGroup,
  FindFriendIcon,
  Location_marker,
  MessageImg,
  PickleballYellow,
  Search,
  Trophy,
} from '@assets/images';
import {
  Dimension,
  Durations,
  Height,
  IconSize,
  Opacity,
  Timeout,
  windowWidth,
} from '@constants/common';
import { navigate } from '@utils/navUtils';
import * as screens from '../../constants/screens';
import { ActionButtonSheetProps } from './types';
import { isGuestUser } from '@utils/authRoles';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { useTranslation } from 'react-i18next';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { SET_STATUS_NAVIGATOR } from '../../constants/screens';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { BracketBuilderEnum } from '@enums/ENUM';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@redux/store';
import { setShowActionSheet } from '@redux/reducers/bottomTabActionSlice';
import { useTheme } from '@styles/theme/ThemeProvider';
import { recordGameFormats } from '../../data/DummyDataList';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import Svg, { Path } from 'react-native-svg';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import User from '@assets/images/user';
import { getStatusNameById } from '@utils/commonUtils';

const CenterActionButtons = ({
  hideCenterActionButtons,
  showSignupModal,
  onPressClose,
}: ActionButtonSheetProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const isGuestLogin = isGuestUser();
  const dispatch = useDispatch<AppDispatch>();
  const tabHeight = Dimension.xLarge3;
  const { clearGroupInfo } = useCreateNewGroup();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );
  const status = useSelector(
    (state: RootState) => state?.reducer?.userStatus?.status?.status || 0,
  );

  const [userStatus, setUserStatus] = useState<string>('');

  useEffect(() => {
    setUserStatus(getStatusNameById(status));
  }, [status]);

  const { theme } = useTheme();
  const styles = createStyles(theme);

  const checkIn = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(SET_STATUS_NAVIGATOR, { fromActionButton: true });
    }
  };
  const sendMessage = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.MESSAGE_FEED);
    }
    amplitudeTrackEvent(amplitudeEvents.FRIENDS, userProps, {
      screenName: screens.MESSAGE_FEED,
    });
  };

  const findGame = () => {
    hideCenterActionButtons();
    navigate(screens.GAME_FEED);
    setTimeout(() => {
      navigate(screens.EXPLORE_FEED, {
        tabName: Labels.exploreScreen.Games,
      });
    }, Timeout.timeout0);
  };

  const createGroup = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      clearGroupInfo();
      setTimeout(() => {
        navigate(screens.MY_GROUPS, { screen: screens.ADD_NEW_GROUP });
      }, Durations.Low);
    }
  };
  const findFriend = () => {
    hideCenterActionButtons();
    navigate(screens.GAME_FEED);
    setTimeout(() => {
      navigate(screens.EXPLORE_FEED, {
        tabName: Labels.exploreScreen.FindNewFriends,
      });
    }, Timeout.timeout0);
  };
  const createGame = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.SCRAMBLE_BASIC_INFO);
    }
  };
  const recordGameResults = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.SELECT_FORMAT, {
        pickupGameOption: BracketBuilderEnum.RECORD_A_GAME,
        listFormatData: recordGameFormats,
      });
    }
  };
  const myProfile = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.USER_PROFILE_NAVIGATOR, {
        screen: screens.USER_PROFILE,
        params: {
          userId: userData?.uuid,
          userStatus,
        },
      });
    }
  };
  return (
    <CommonSafeAreaView>
      <TouchableWithoutFeedback
        onPress={() => dispatch(setShowActionSheet(false))}>
        <View style={styles.container}>
          {/* TODO: As per the ticket PG-4292 this need to be removed and replaced with create pickup game */}
          {/* <ActionButtonCard
            buttonText={'ActionBottons.CHECK_IN'}
            buttonIcon={
              <Location_marker
                color={theme.colors.background}
                height={IconSize.xlarge1}
                width={IconSize.xlarge1}
              />
            }
            onButtonPress={() => {
              checkIn();
              amplitudeTrackEvent(
                `${t('ActionBottons.CHECK_IN')} clicked`,
                userProps,
              );
            }}
          /> */}
          <ActionButtonCard
            buttonText={'ActionBottons.CREATE_GAME'}
            buttonIcon={<PickleballYellow color={theme.colors.background} />}
            onButtonPress={() => {
              createGame();
              amplitudeTrackEvent(
                `${t('ActionBottons.CREATE_GAME')} clicked`,
                userProps,
              );
            }}
          />
          {/* TODO: THIS ACTION IS REMOVED FROM FIGMA. ISSUE RAISED BY QA SO THAT IS WHY I HAVE COMMENTED THIS */}
          {/* <ActionButtonCard
            buttonText={'ActionBottons.FIND_GAME'}
            buttonIcon={
              <Search
                color={theme.colors.background}
                height={IconSize.xlarge1}
                width={IconSize.xlarge1}
              />
            }
            onButtonPress={() => {
              findGame();
              amplitudeTrackEvent(
                `${t('ActionBottons.FIND_GAME')} clicked`,
                userProps,
              );
            }}
          /> */}
          <ActionButtonCard
            buttonText={'ActionBottons.EXPLORE_FREINDS'}
            buttonIcon={<FindFriendIcon color={theme.colors.background} />}
            onButtonPress={() => {
              findFriend();

              amplitudeTrackEvent(
                `${t('ActionBottons.EXPLORE_FREINDS')} clicked`,
                userProps,
              );
            }}
          />
          <ActionButtonCard
            buttonText={'ActionBottons.SEND_MESSAGE'}
            buttonIcon={<MessageImg style={styles.messageIcon} />}
            onButtonPress={() => {
              sendMessage();
              amplitudeTrackEvent(
                `${t('ActionBottons.SEND_MESSAGE')} clicked`,
                userProps,
              );
            }}
          />
          <ActionButtonCard
            buttonText={'ActionBottons.CREATE_GAROUP'}
            buttonIcon={<CreateGroup pathFill={theme.colors.background} />}
            onButtonPress={() => {
              createGroup();
              amplitudeTrackEvent(
                `${t('ActionBottons.CREATE_GAROUP')} clicked`,
                userProps,
              );
            }}
          />
          <ActionButtonCard
            buttonText={'ActionBottons.RECORD_GAME_RESULTS'}
            buttonIcon={
              <Trophy
                height={IconSize.xlarge1}
                width={IconSize.xlarge1}
                color={theme.colors.background}
              />
            }
            onButtonPress={() => {
              recordGameResults();
              amplitudeTrackEvent(
                `${t('ActionBottons.RECORD_GAME_RESULTS')} clicked`,
                userProps,
              );
            }}
          />
          <ActionButtonCard
            buttonText={'ActionBottons.MY_PROFILE'}
            buttonIcon={
              <User
                height={IconSize.xlarge1}
                width={IconSize.xlarge1}
                color={theme.colors.background}
              />
            }
            onButtonPress={() => {
              myProfile();
              amplitudeTrackEvent(
                `${t('ActionBottons.MY_PROFILE')} clicked`,
                userProps,
              );
            }}
          />
          <View style={styles.tabViewContainer}>
            <View style={styles.tabContainer}>
              <View style={styles.shadowWrapper}>
                <Svg
                  width={windowWidth}
                  height={tabHeight + Height.height20}
                  viewBox="0 0 360 56"
                  preserveAspectRatio="none"
                  style={styles.svgStyle}>
                  <Path
                    d="M128 0C138.25 0 147.43 5 152.23 12C157.601 19 168.26 23 180.53 23H181.47C193.74 23 204.4 19 209.77 12C214.57 5 223.75 0 234 0H360V56H0V0H128Z"
                    fill={theme.colors.background}
                  />
                </Svg>
              </View>
              <TouchableOpacity
                activeOpacity={Opacity.opacity7}
                onPress={onPressClose}
                style={styles.fabButton}>
                <ActionCloseIcon pathFill={theme.colors.background} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </CommonSafeAreaView>
  );
};
export default CenterActionButtons;
