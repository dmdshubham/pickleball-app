import React from 'react';
import { View } from 'react-native';

import CommonSafeAreaView from '@components/CommonSafeareaView';
import { bracketBuilderStyles } from './styles';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { rf } from '@utils/commonUtils';
import { UnionIcon } from '@assets/images';

const BracketBuilder = () => {
  return (
    <CommonSafeAreaView style={bracketBuilderStyles.safeArea}>
      <View style={bracketBuilderStyles.featureIsNextUpContainer}>
        <Text
          content="Labels.common.featureNextUp"
          fontFamily={Fonts.workSansMedium}
          fontSize={rf(FontSizes.fontLarge2)}
          color={Color.lightWhite}
          style={bracketBuilderStyles.featureText}
        />
        <UnionIcon fillRule="evenodd" />
        <View style={bracketBuilderStyles.descriptionText}>
          <Text
            content="Labels.common.featureNextDescription"
            fontFamily={Fonts.sfProRegular}
            fontSize={rf(FontSizes.fontSmall2)}
            color={Color.lightWhite}
          />
        </View>
      </View>
    </CommonSafeAreaView>
  );
};

export default BracketBuilder;
