import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { ActionBottons } from '@constants/labels';
import ActionButtonCard from './ActionButtonCard';
import {
  CreateGroup,
  Location_marker,
  MessageImg,
  PickleballYellow,
  Search,
} from '@assets/images';
import { Color, Dimension, IconSize } from '@constants/common';
import { push } from '@utils/navUtils';
import * as screens from '../../constants/screens';
import { ActionButtonSheetProps } from './types';
import { isGuestUser } from '@utils/authRoles';

const CenterActionButtons = ({
  hideCenterActionButtons,
  showSignupModal,
}: ActionButtonSheetProps) => {
  const sendMessage = () => {};
  const checkIn = () => {
    hideCenterActionButtons();
    push(screens.FIND_CONTACTS);
  };
  const findGame = () => {};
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
      push(screens.CREATE_NEW_GAME, { isEdit: false });
    }
  };
  return (
    <View style={styles.container}>
      <ActionButtonCard
        buttonText={'ActionBottons.SEND_MESSAGE'}
        buttonIcon={<MessageImg style={styles.messageIcon} />}
        onButtonPress={sendMessage}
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
        onButtonPress={checkIn}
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
        onButtonPress={findGame}
      />
      <ActionButtonCard
        buttonText={'ActionBottons.CREATE_GAROUP'}
        buttonIcon={<CreateGroup style={{ color: Color.chineseBlack }} />}
        onButtonPress={createGroup}
      />
      <ActionButtonCard
        buttonText={'ActionBottons.CREATE_GAME'}
        buttonIcon={<PickleballYellow color={Color.chineseBlack} />}
        onButtonPress={createGame}
      />
    </View>
  );
};
export default CenterActionButtons;
