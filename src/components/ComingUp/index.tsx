import { UnionIcon } from '@assets/images';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import { t } from 'i18next';
import React from 'react';
import { View } from 'react-native';
import { styles } from './style';

const ComingUp: React.FC = () => {
  return (
    <View style={styles.friendsContainer}>
      <Text
        content={t('Labels.common.featureNextUp')}
        fontFamily={Fonts.workSansMedium}
        fontSize={rf(FontSizes.fontMedium3)}
        color={Color.white}
        style={styles.featureText}
      />
      <View style={styles.alignCenterIcon}>
        <UnionIcon fillRule="evenodd" />
      </View>

      <View style={styles.descriptionText}>
        <Text
          content="Labels.common.featureNextDescription"
          fontFamily={Fonts.sfProRegular}
          fontSize={rf(FontSizes.fontMedium1)}
          color={Color.lightWhite}
        />
      </View>
    </View>
  );
};

export default ComingUp;
