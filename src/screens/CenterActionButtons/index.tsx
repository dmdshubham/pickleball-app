import React, { useState } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import ActionButtonCard from './ActionButtonCard';
import {
  CreateGroup,
  FindFriendIcon,
  Location_marker,
  MessageImg,
  PickleballYellow,
  Search,
} from '@assets/images';
import { Color, IconSize, Timeout } from '@constants/common';
import { navigate, push } from '@utils/navUtils';
import * as screens from '../../constants/screens';
import { ActionButtonSheetProps } from './types';
import { isGuestUser } from '@utils/authRoles';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { useTranslation } from 'react-i18next';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { SET_STATUS_NAVIGATOR } from '../../constants/screens';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { ChatType } from '@enums/ENUM';
import ComingSoonModal from '@components/ComingSoonModal';

const CenterActionButtons = ({
  hideCenterActionButtons,
  showSignupModal,
}: ActionButtonSheetProps) => {
  const { t } = useTranslation();
  const userProps = useUserTrackingProps();
  const [showComingSoonModal, setShowComingSoonModal] =
    useState<boolean>(false);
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
      navigate(screens.PRIVATE_CHAT);
      // let channelType = ChatType.GROUP;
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
    }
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
  const isGuestLogin = isGuestUser();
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
      navigate(screens.BRACKET_PICKUP_PICKLEBALL);
    }
  };
  return (
    <View style={styles.container}>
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
        buttonText={'ActionBottons.EXPLORE_FREINDS'}
        buttonIcon={<FindFriendIcon />}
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
          // setShowComingSoonModal(true);
          sendMessage();
          amplitudeTrackEvent(
            `${t('ActionBottons.SEND_MESSAGE')} clicked`,
            userProps,
          );
        }}
      />
      <ActionButtonCard
        buttonText={'ActionBottons.CREATE_GAROUP'}
        buttonIcon={<CreateGroup style={{ color: Color.chineseBlack }} />}
        onButtonPress={() => {
          // setShowComingSoonModal(true)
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
      <ComingSoonModal
        visible={showComingSoonModal}
        onRequestClose={() => setShowComingSoonModal(false)}
      />
    </View>
  );
};
export default CenterActionButtons;
