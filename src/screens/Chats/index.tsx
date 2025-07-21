import React from 'react';
import { StatusBar, TouchableOpacity, View } from 'react-native';
import { Color, Fonts, FontSizes } from '@constants/common';
import { goBack, navigate } from '@utils/navUtils';
import * as screens from '@constants/screens';
import { createStyles } from './styles';
import ChatHeader from './ChatHeader';
import GroupChatIcon from '@assets/images/groupChatIcon';
import Text from '@components/Text';
import { RightArrow } from '@assets/images';
import ClubsChatIcon from '@assets/images/clubsChatIcon';
import { DirectChatIcon } from '@assets/images/directChatIcon';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonSafeAreaView from '@components/CommonSafeareaView';

const ChatFeed = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <CommonSafeAreaView>
      <StatusBar backgroundColor={Color.chineseBlack} />
      <View style={styles.container}>
        <View style={styles.chatHeaderWrapper}>
          <ChatHeader goBack={goBack} />
        </View>

        <TouchableOpacity
          onPress={() => navigate(screens.GROUP_CHAT)}
          style={styles.chatTypeView}>
          <View style={styles.rowFlex}>
            <GroupChatIcon color={theme.colors.primary} />
            <Text
              content={'Labels.chatFeed.groupChats'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.marginL10}
            />
          </View>
          <RightArrow />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigate(screens.COURT_CHAT)}
          style={styles.chatTypeView}>
          <View style={styles.rowFlex}>
            <ClubsChatIcon color={theme.colors.primary} />
            <Text
              content={'Labels.chatFeed.clubsCourtsChats'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.marginL10}
            />
          </View>
          <RightArrow />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => navigate(screens.PRIVATE_CHAT)}
          style={styles.chatTypeView}>
          <View style={styles.rowFlex}>
            <DirectChatIcon color={theme.colors.primary} />
            <Text
              content={'Labels.chatFeed.directChats'}
              fontFamily={Fonts.workSansMedium}
              fontSize={FontSizes.fontMedium1}
              style={styles.marginL10}
            />
          </View>
          <RightArrow />
        </TouchableOpacity>

        {/* <ChatTopTabs /> */}
      </View>
    </CommonSafeAreaView>
  );
};

export default ChatFeed;
