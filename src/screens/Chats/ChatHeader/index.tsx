import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import Text from '@components/Text';
import {
  Color,
  Fonts,
  FontSizes,
} from '@constants/common';
import { chatHeaderStyle } from './styles';
import { ChatHeaderProps } from '../types';
import { ArrowLeft, ChatCircleYellow } from '@assets/images';

import { goBack } from '@utils/navUtils';

const ChatHeader = ({ onPressFriends, onPressChat }: ChatHeaderProps) => {
  return (
    <View style={chatHeaderStyle.container}>
      <View style={chatHeaderStyle.header}>
        <TouchableOpacity onPress={goBack}>
          <ArrowLeft color={Color.arcticLime} />
        </TouchableOpacity>
        <Text
          content={'Labels.chatFeed.Chats'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge6}
          color={Color.white}
          style={chatHeaderStyle.marginLeft12}
        />
      </View>
      <View style={chatHeaderStyle.buttonsRowContainer}>
        <TouchableOpacity activeOpacity={0.7} onPress={onPressChat}>
          <ChatCircleYellow />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatHeader;
