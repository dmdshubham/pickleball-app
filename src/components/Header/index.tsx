import React, { ReactNode } from 'react';
import {
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import Text from '@components/Text';
import { ArrowLeft } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';

interface props {
  title: string;
  rightText?: string;
  goBack: () => void;
  titleStyle?: TextStyle;
  rightTextStyle?: TextStyle;
  activeOpacity?: TouchableOpacityProps['activeOpacity'];
  onPressRightText?: () => void;
  disabledHeaderRight?: boolean;
  rightElement?: ReactNode
}

const Header = ({
  title,
  rightText = '',
  goBack,
  titleStyle,
  rightTextStyle,
  onPressRightText,
  activeOpacity = 1,
  disabledHeaderRight = false,
  rightElement
}: props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goBack}>
        <ArrowLeft style={globalStyles.marginRight12} />
      </TouchableOpacity>
      <Text
        content={title}
        style={[globalStyles.header2, styles.flex1, titleStyle]}
      />
      <TouchableOpacity
        disabled={disabledHeaderRight}
        onPress={onPressRightText}
        style={disabledHeaderRight ? styles.disabledRight : null}
        activeOpacity={activeOpacity}>
        {rightElement ?
          rightElement
          :
          <Text
            content={rightText}
            style={[globalStyles.header2, styles.headerTxt, rightTextStyle]}
          />
        }
      </TouchableOpacity>
    </View>
  );
};

export default Header;
