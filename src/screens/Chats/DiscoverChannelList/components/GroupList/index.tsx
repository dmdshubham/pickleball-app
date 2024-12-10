import React from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import Text from '@components/Text';
import { CHAT_USER_DEFAULT_PIC, LocationCircleMarker } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { GroupListProps } from './type';
import HotFavourite from '@assets/images/hotFavourite';
import styles from '../../styles';

const GroupList = ({ channel, pressOnChannel }: GroupListProps) => {
  const { t } = useTranslation();
  return (
    <>
      <View style={styles.channelContainer}>
        <View>
          <Image
            source={
              channel?.group_image
                ? { uri: channel?.group_image }
                : CHAT_USER_DEFAULT_PIC
            }
            style={styles.channelAvatar}
          />
          <View style={styles.hotGroupIcon}>
            {channel?.is_trending ? <HotFavourite /> : <LocationCircleMarker />}
          </View>
        </View>
        <View style={styles.channelInfo}>
          <View style={styles.spaceBetweenView}>
            <View style={globalStyles.points}>
              <Text content={channel?.group_name} style={styles.channelName} />
            </View>
          </View>
          <View style={styles.spaceBetweenView}>
            <Text
              content={
                String(channel?.total_member) +
                ' ' +
                t('Labels.chatFeed.members')
              }
              style={styles.membersCount}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={() => pressOnChannel()}
          style={styles.viewBox}>
          <Text content={'Labels.homeFeed.View'} style={styles.viewText} />
        </TouchableOpacity>
      </View>
      <View style={styles.borderStyle} />
    </>
  );
};
export default GroupList;
