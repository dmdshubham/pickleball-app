import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { chatHeaderStyle } from './styles';
import { ChatHeaderProps } from '../types';

const ChatHeader = ({ onPressFriends, onPressChat }: ChatHeaderProps) => {
  return (
    <View style={chatHeaderStyle.container}>
      <View style={chatHeaderStyle.header}>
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
