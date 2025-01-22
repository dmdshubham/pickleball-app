import React, { ReactNode } from 'react';
import {
  Image,
  ImageProps,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import Text from '@components/Text';
import { ArrowLeft } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import { Opacity } from '@constants/common';

interface props {
  title?:string
  rightText?: string;
  goBack: () => void;
  titleStyle?: TextStyle;
  rightTextStyle?: TextStyle;
  activeOpacity?: TouchableOpacityProps['activeOpacity'];
  onPressRightText?: () => void;
  disabledHeaderRight?: boolean;
  rightElement?: ReactNode;
  isLeftImage?: boolean;
  imgUri?: ImageProps['source'];
}

const Header = ({
  title,
  rightText = '',
  goBack,
  titleStyle,
  rightTextStyle,
  onPressRightText,
  activeOpacity = Opacity.opacity10,
  disabledHeaderRight = false,
  rightElement,
  isLeftImage = false,
  imgUri,
}: props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goBack}>
        <ArrowLeft style={globalStyles.marginRight12} />
      </TouchableOpacity>
      {isLeftImage ? <Image style={styles.leftImage} source={imgUri} /> : null}
      <Text
        content={title ?? ''}
        style={[globalStyles.header2, styles.flex1, titleStyle]}
      />
      <TouchableOpacity
        disabled={disabledHeaderRight}
        onPress={onPressRightText}
        style={disabledHeaderRight ? styles.disabledRight : null}
        activeOpacity={activeOpacity}>
        {rightElement ? (
          rightElement
        ) : (
          <Text
            content={rightText}
            style={[globalStyles.header2, styles.headerTxt, rightTextStyle]}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Header;
