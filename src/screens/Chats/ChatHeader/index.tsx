import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import Text from '@components/Text';
import {
  ButtonRole,
  Color,
  Dimension,
  Fonts,
  FontSizes,
} from '@constants/common';
import { chatHeaderStyle } from './styles';
import { Labels } from '@constants/labels';
import Button from '@components/Button';
import { ChatHeaderProps } from '../types';
import { Chat, ChatCircleYellow, UserFriends } from '@assets/images';

const ChatHeader = ({ onPressFriends, onPressChat }: ChatHeaderProps) => {
  return (
    <View style={chatHeaderStyle.container}>
      <Text
        content={'Labels.chatFeed.Chats'}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontLarge6}
        color={Color.white}
      />
      <View style={chatHeaderStyle.buttonsRowContainer}>
        
        {/* <Button  // Commenting for now as per Nick suggestion
          title={'Labels.gameInvite.Friends'}
          role={ButtonRole.transparentContainerYellow}
          onPress={onPressFriends}
          color={Color.white}
          style={chatHeaderStyle.friendsButton}
          sideImageComponent={<UserFriends />}
          titleStyle={chatHeaderStyle.friendsTitle}
        /> */}
        <TouchableOpacity activeOpacity={0.7} onPress={onPressChat}>
          <ChatCircleYellow />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatHeader;
