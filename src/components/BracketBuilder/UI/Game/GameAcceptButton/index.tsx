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
}) => {
  return (
    <View style={styles.acceptButtonContainer}>
      <Button
        width={Percentages.percent45}
        title={Buttons.BACK}
        role={ButtonRole.transparentContainerYellow}
        color={Color.white}
        onPress={onBackPress}
      />
      <Button
        width={Percentages.percent45}
        color={Color.chineseBlack}
        title={Buttons.INVITE_FRIENDS}
        role={ButtonRole.primary}
        onPress={handleInviteFriend}
      />
    </View>
  );
};

export default GameAcceptButton;
