import React, { useState } from 'react';
import { TouchableWithoutFeedback, View } from 'react-native';
import { createStyles } from './styles';
import { Labels } from '@constants/labels';
import ActionButtonCard from './ActionButtonCard';
import {
  CreateGroup,
  FindFriendIcon,
  Location_marker,
  MessageImg,
  PickleballYellow,
  Search,
  Trophy,
} from '@assets/images';
import { Color, IconSize, Radius, Timeout } from '@constants/common';
import { navigate, push } from '@utils/navUtils';
import * as screens from '../../constants/screens';
import { ActionButtonSheetProps } from './types';
import { isGuestUser } from '@utils/authRoles';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { useTranslation } from 'react-i18next';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { SET_STATUS_NAVIGATOR } from '../../constants/screens';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { BlurTypeEnum, BracketBuilderEnum, ChatType } from '@enums/ENUM';
import { BlurView } from '@react-native-community/blur';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@redux/store';
import { setShowActionSheet } from '@redux/reducers/bottomTabActionSlice';
import { useTheme } from '@styles/theme/ThemeProvider';
import { recordGameFormats } from '../../data/DummyDataList';

const CenterActionButtons = ({
  hideCenterActionButtons,
  showSignupModal,
}: ActionButtonSheetProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const isGuestLogin = isGuestUser();
  const dispatch = useDispatch<AppDispatch>();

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
      navigate(screens.MY_GROUPS);
    }
  };
  const findFriend = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.GAME_FEED);
      setTimeout(() => {
        navigate(screens.EXPLORE_FEED, {
          tabName: Labels.exploreScreen.FindNewFriends,
        });
      }, Timeout.timeout0);
    }
  };
  const createGame = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.BRACKET_PICKUP_PICKLEBALL);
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
  return (
    <TouchableWithoutFeedback
      onPress={() => dispatch(setShowActionSheet(false))}>
      <View style={styles.container}>
        <BlurView
          style={styles.blurViewStyle}
          blurType={BlurTypeEnum.LIGHT}
          blurAmount={Radius.radius4}
          reducedTransparencyFallbackColor={Color.white}
        />
        <ActionButtonCard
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
        />
        <ActionButtonCard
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
        />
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
      </View>
    </TouchableWithoutFeedback>
  );
};
export default CenterActionButtons;
