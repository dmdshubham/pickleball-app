import React, { useCallback } from 'react';
import { SafeAreaView, StatusBar, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { GROUP_CHANNEL_CREATE } from '@constants/screens';
import { ChatType } from '@enums/ENUM';
import { Color, Fonts, FontSizes } from '@constants/common';
import { navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { styles } from './styles';
import ChatHeader from './ChatHeader';
import ChatTopTabs from './ChatTab';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import GroupChatIcon from '@assets/images/groupChatIcon';
import Text from '@components/Text';
import { RightArrow } from '@assets/images';
import ClubsChatIcon from '@assets/images/clubsChatIcon';
import { DirectChatIcon } from '@assets/images/directChatIcon';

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

        <TouchableOpacity
          onPress={() => navigate(screens.GROUP_CHAT)}
          style={styles.chatTypeView}>
          <View style={styles.rowFlex}>
            <GroupChatIcon />
            <Text
              content={'Labels.chatFeed.groupChats'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              color={Color.white}
              style={styles.marginL10}
            />
          </View>
          <RightArrow />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigate(screens.COURT_CHAT)}
          style={styles.chatTypeView}>
          <View style={styles.rowFlex}>
            <ClubsChatIcon />
            <Text
              content={'Labels.chatFeed.clubsCourtsChats'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              color={Color.white}
              style={styles.marginL10}
            />
          </View>
          <RightArrow />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigate(screens.PRIVATE_CHAT)}
          style={styles.chatTypeView}>
          <View style={styles.rowFlex}>
            <DirectChatIcon />
            <Text
              content={'Labels.chatFeed.directChats'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              color={Color.white}
              style={styles.marginL10}
            />
          </View>
          <RightArrow />
        </TouchableOpacity>

        {/* <ChatTopTabs /> */}
      </View>
    </SafeAreaView>
  );
};

export default ChatFeed;
