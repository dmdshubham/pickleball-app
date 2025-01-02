import Button from '@components/Button';
import { ButtonRole, Color, Percentages } from '@constants/common';
import { Buttons } from '@constants/labels';
import React from 'react';
import { View } from 'react-native';
import { styles } from './style';
import { faCheck, faClose } from '@fortawesome/pro-regular-svg-icons';
import { GameNotAcceptedButtonProps } from '../type';

const GameNotAcceptedButton: React.FC<GameNotAcceptedButtonProps> = ({
  handlePressAccept,
  handlePressDecline,
  onBackPress,
  isBackBtn = true,
  customStyle,
}) => {
  return (
    <View style={{ ...styles.buttonContainer, ...customStyle }}>
      {isBackBtn && (
        <Button
          width={Percentages.hundred}
          title={'Buttons.BACK'}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={onBackPress}
        />
      )}
      <View style={styles.notAcceptBtnContainer}>
        <Button
          iconName={faClose}
          width={Percentages.percent45}
          title={' ' + Buttons.DECLINE}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}
          onPress={handlePressDecline}
        />
        <Button
          iconName={faCheck}
          iconColor={Color.chineseBlack}
          width={Percentages.percent48}
          color={Color.chineseBlack}
          title={' ' + Buttons.ACCEPT}
          role={ButtonRole.primary}
          onPress={handlePressAccept}
        />
      </View>
    </View>
  );
};

export default GameNotAcceptedButton;
