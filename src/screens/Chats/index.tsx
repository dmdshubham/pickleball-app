import React, { useCallback } from 'react';
import { SafeAreaView, StatusBar, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { GROUP_CHANNEL_CREATE } from '@constants/screens';
import { ChatType } from '@enums/ENUM';
import { Color } from '@constants/common';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { styles } from './styles';
import ChatHeader from './ChatHeader';
import ChatTopTabs from './ChatTab';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';

const ChatFeed = () => {
  const navigation = useNavigation<any>();
  const userProps = useUserTrackingProps();

  const _handleChatPress = useCallback(() => {
    let channelType = ChatType.GROUP;
    navigation.navigate(GROUP_CHANNEL_CREATE, { channelType });
    amplitudeTrackEvent(amplitudeEvents.CREATE_CHAT_GROUP, userProps, {
      screenName: screens.MESSAGE_FEED,
      channelType: channelType,
    });

  }, [navigation, ChatType.GROUP]);

  return (
    <SafeAreaView style={styles.safeAreaContianer}>
      <StatusBar backgroundColor={Color.chineseBlack} />
      <View style={styles.container}>
        <View style={styles.chatHeaderWrapper}>
          <ChatHeader
            onPressChat={_handleChatPress}
            onPressFriends={() => {
              navigate(screens.FRIEND_LIST);
              amplitudeTrackEvent(amplitudeEvents.FRIENDS, userProps, {
                screenName: screens.MESSAGE_FEED,
              });
            }}
          />
        </View>
        <ChatTopTabs />
      </View>
    </SafeAreaView>
  );
};

export default ChatFeed;
