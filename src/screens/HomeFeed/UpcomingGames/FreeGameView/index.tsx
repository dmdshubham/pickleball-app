import Button from '@components/Button';
import Text from '@components/Text';
import { ButtonRole } from '@constants/common';
import React from 'react';
import { View, Text as RNText } from 'react-native';
import { styles } from './styles';
import { useTranslation } from 'react-i18next';
import { navigate } from '@utils/navUtils';
import { BRACKET_PICKUP_PICKLEBALL } from '@constants/screens';
import { Fire, PingPongPaddle } from '@assets/images';

const FreeGameView = () => {
  const { t } = useTranslation();

  const freeText = 'Labels.common.youAreFree';
  return (
    <View style={styles.container}>
      <Text content={t(freeText)} style={styles.text} />
      <View style={styles.row}>
        <View style={styles.textContainer}>
          <RNText style={styles.subText}>
            {t('Labels.common.grabPaddle')} 
            <PingPongPaddle />
            <Fire />
          </RNText>
        </View>
        <Button
          title={'Buttons.CREATE_A_GAME'}
          onPress={() => {
            navigate(BRACKET_PICKUP_PICKLEBALL);
          }}
          role={ButtonRole.primary}
          style={styles.button}
        />
      </View>
    </View>
  );
};

export default FreeGameView;
