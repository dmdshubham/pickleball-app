import React, { ReactNode } from 'react';
import {
  Image,
  ImageProps,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewProps,
} from 'react-native';
import Text from '@components/Text';
import { ArrowLeft } from '@assets/images';
import { createStyles } from './styles';
import { Color, CountInt, Opacity } from '@constants/common';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { Buttons } from '@constants/labels';

interface props {
  title?: string;
  rightText?: string;
  goBack: () => void;
  titleStyle?: TextStyle | TextStyle[];
  rightTextStyle?: TextStyle | TextStyle[];
  activeOpacity?: TouchableOpacityProps['activeOpacity'];
  onPressRightText?: () => void;
  disabledHeaderRight?: boolean;
  rightElement?: ReactNode;
  isLeftImage?: boolean;
  imgUri?: ImageProps['source'];
  containerStyle?: ViewProps['style'];
  isShowLeftArrow?: boolean;
  otherElement?: ReactNode;
  disableOtherElement?: boolean;
  onPressOtherElement?: () => void;
  enableTitleClick?: boolean;
  semiTitle?: string;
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
  containerStyle,
  isShowLeftArrow = true,
  otherElement,
  disableOtherElement,
  semiTitle,
  onPressOtherElement,
  enableTitleClick = false,
}: props) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const styles = createStyles(theme);
  return (
    <View style={[styles.container, containerStyle]}>
      {isShowLeftArrow && (
        <TouchableOpacity activeOpacity={Opacity.opacity8} onPress={goBack}>
          <ArrowLeft
            color={theme.dark ? Color.white : Color.black}
            style={globalStyles.marginRight12}
          />
        </TouchableOpacity>
      )}
      {isLeftImage ? <Image style={styles.leftImage} source={imgUri} /> : null}
      <TouchableOpacity
        activeOpacity={Opacity.opacity8}
        disabled={
          !enableTitleClick
            ? title !== Buttons.BACK && title !== 'Buttons.BACK'
            : false
        }
        onPress={goBack}
        style={styles.flex1}>
        <Text
          content={title ?? ''}
          numberOfLines={CountInt.count1}
          style={[globalStyles.header2, titleStyle]}
        />
        {semiTitle ? (
          <Text
            content={semiTitle ?? ''}
            style={[globalStyles.semiHeader, titleStyle]}
          />
        ) : null}
      </TouchableOpacity>
      <TouchableOpacity
        disabled={disabledHeaderRight}
        onPress={onPressRightText}
        style={disabledHeaderRight ? styles.disabledRight : {}}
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
      {otherElement && (
        <TouchableOpacity
          disabled={disableOtherElement}
          onPress={onPressOtherElement}
          style={disableOtherElement ? styles.disabledRight : {}}
          activeOpacity={activeOpacity}>
          {otherElement}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default React.memo(Header);
