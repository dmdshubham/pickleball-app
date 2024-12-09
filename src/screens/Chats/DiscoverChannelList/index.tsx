import { useEffect } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { DISCOVER_CHAT, GROUP_CHANNEL } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import useUserTrackingProps from '@hooks/useUserTrackingProps';
import { useSendbirdChatInfo } from '@redux/hooks/useSendbirdChatInfo';
import GroupList from './components/GroupList';
import styles from './styles';
import { useIsFocused } from '@react-navigation/native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import {
  BorderRadius,
  Color,
  Dimension,
  Fonts,
  FontSizes,
} from '@constants/common';
import { rf, rw } from '@utils/commonUtils';
import { ChatRoundIcon } from '@assets/images';

const DiscoverChannelList = () => {
  const userProps = useUserTrackingProps();
  const { t } = useTranslation();
  const { fetchDiscoverGroupList, discoverGroupList } = useSendbirdChatInfo();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      fetchDiscoverGroupList();
    }
  }, [isFocused]);

  const listEmptyComponent = () => {
    return (
      <View style={styles.listEmptyComponent}>
        <ChatRoundIcon
          height={rw(Dimension.xLarge2)}
          width={rw(Dimension.xLarge2)}
          strokeWidth={BorderRadius.small1}
        />
        <Text
          color={Color.lightWhite}
          fontSize={rf(FontSizes.fontSmall4)}
          fontFamily={Fonts.sfProRegular}
          content={'Labels.chatFeed.noChannels'}
          style={styles.noChannelText}
        />
      </View>
    );
  };

  return (
    <View style={styles.parentContainer}>
      <FlatList
        data={discoverGroupList}
        ListEmptyComponent={listEmptyComponent}
        contentContainerStyle={globalStyles.flex1}
        keyExtractor={(_, index) => index?.toString()}
        renderItem={({ item }) => {
          return (
            <GroupList
              channel={item}
              pressOnChannel={() => {
                if (item?.channel_url) {
                  navigate(GROUP_CHANNEL, {
                    channelUrl: item?.channel_url,
                    groupId: item?.id,
                  });
                  amplitudeTrackEvent(
                    amplitudeEvents.DISCOVER_CHANNEL_CLICK,
                    userProps,
                    {
                      screenName: DISCOVER_CHAT,
                      channelName: item?.group_name,
                    },
                  );
                }
              }}
            />
          );
        }}
      />
    </View>
  );
};

export default DiscoverChannelList;
