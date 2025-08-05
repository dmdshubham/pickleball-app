import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { Buttons } from '@constants/labels';
import React from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { GameAcceptButtonProps } from '../type';

const GameAcceptButton: React.FC<GameAcceptButtonProps> = ({
  onBackPress,
  handleInviteFriend,
  acceptButtonStyle = {},
  acceptButtonTitleStyle = {},
  cancelButtonStyle = {},
  cancelButtonTitleStyle = {},
  customStyle = {},
  acceptTitle = Buttons.INVITE_FRIENDS,
  cancelTitle = Buttons.BACK,
}) => {
  return (
    <View style={[styles.acceptButtonContainer, customStyle]}>
      <Button
        width={Percentages.percent45}
        title={cancelTitle}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={onBackPress}
        style={cancelButtonStyle}
        titleStyle={cancelButtonTitleStyle}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={acceptTitle}
        role={ButtonRole.primary}
        onPress={handleInviteFriend}
        style={acceptButtonStyle}
        titleStyle={acceptButtonTitleStyle}
      />
    </View>
  );
};

export default GameAcceptButton;
