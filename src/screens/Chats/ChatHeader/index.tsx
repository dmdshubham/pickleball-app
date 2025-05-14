import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import Text from '@components/Text';
import { Color, Fonts, FontSizes, Opacity } from '@constants/common';
import { chatHeaderStyle } from './styles';
import { ChatHeaderProps } from '../types';
import { ArrowLeft } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';

const ChatHeader = ({ goBack }: ChatHeaderProps) => {
  const { theme } = useTheme();

  return (
    <View style={chatHeaderStyle.container}>
      <View style={chatHeaderStyle.header}>
        <TouchableOpacity activeOpacity={Opacity.opacity8} onPress={goBack}>
          <ArrowLeft
            color={theme.colors.primary}
            style={globalStyles.marginRight12}
          />
        </TouchableOpacity>
        <Text
          content={'Labels.chatFeed.Chats'}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontLarge2}
          color={Color.white}
          style={chatHeaderStyle.marginLeft12}
        />
      </View>
    </View>
  );
};

export default ChatHeader;
