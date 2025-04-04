import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { ActionBottons, Labels } from '@constants/labels';
import ActionButtonCard from './ActionButtonCard';
import {
  CreateGroup,
  Location_marker,
  MessageImg,
  PickleballYellow,
  Search,
} from '@assets/images';
import { Color, Dimension, IconSize, Timeout } from '@constants/common';
import { navigate, push, reset } from '@utils/navUtils';
import * as screens from '../../constants/screens';
import { ActionButtonSheetProps } from './types';
import { isGuestUser } from '@utils/authRoles';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { useTranslation } from 'react-i18next';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { SET_STATUS_NAVIGATOR } from '../../constants/screens';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { ChatType } from '@enums/ENUM';

const CenterActionButtons = ({
  hideCenterActionButtons,
  showSignupModal,
}: ActionButtonSheetProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();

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
      let channelType = ChatType.GROUP;
      push(screens.GROUP_CHANNEL_CREATE, { channelType });
    }
    amplitudeTrackEvent(amplitudeEvents.FRIENDS, userProps, {
      screenName: screens.MESSAGE_FEED,
    });
  };

  const exploreFreinds = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.SEARCH_FOLLOWERS);
      // setTimeout(() => {
      //   navigate(screens.EXPLORE_FEED, {
      //     tabName: Labels.exploreScreen.Friends,
      //   });
      // }, Timeout.timeout0);
    }
  };
  const findGame = () => {
    hideCenterActionButtons();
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
      push(screens.CREATE_GROUP);
    }
  };
  const isGuestLogin = isGuestUser();

  const createGame = () => {
    hideCenterActionButtons();
    if (isGuestLogin) {
      showSignupModal();
    } else {
      navigate(screens.BRACKET_PICKUP_PICKLEBALL);
    }
  };
  return (
    <View style={styles.container}>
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
        buttonText={'ActionBottons.CHECK_IN'}
        buttonIcon={
          <Location_marker
            color={Color.chineseBlack}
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
        buttonText={'ActionBottons.EXPLORE_FREINDS'}
        buttonIcon={
          <Search
            color={Color.chineseBlack}
            height={IconSize.xlarge1}
            width={IconSize.xlarge1}
          />
        }
        onButtonPress={() => {
          exploreFreinds();
          amplitudeTrackEvent(
            `${t('ActionBottons.EXPLORE_FREINDS')} clicked`,
            userProps,
          );
        }}
      />
      <ActionButtonCard
        buttonText={'ActionBottons.FIND_GAME'}
        buttonIcon={
          <Search
            color={Color.chineseBlack}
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
        buttonText={'ActionBottons.CREATE_GAROUP'}
        buttonIcon={<CreateGroup style={{ color: Color.chineseBlack }} />}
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
        buttonIcon={<PickleballYellow color={Color.chineseBlack} />}
        onButtonPress={() => {
          createGame();
          amplitudeTrackEvent(
            `${t('ActionBottons.CREATE_GAME')} clicked`,
            userProps,
          );
        }}
      />
    </View>
  );
};
export default CenterActionButtons;
