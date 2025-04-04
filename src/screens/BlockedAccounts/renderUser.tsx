import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import { default as React } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { timeAgoShort } from '@utils/commonUtils';

const RenderUser = ({ item, handleUnblock }: any) => {
  return (
    <View>
      <View style={styles.userprofileView}>
        <View style={styles.contentContainer}>
          <Image
            source={
              item?.profile_image
                ? { uri: item?.profile_image }
                : CHAT_USER_DEFAULT_PIC
            }
            style={styles.profileImageView}
          />
          <View style={styles.detailContainer}>
            <Text
              content={item?.first_name + ' ' + item?.last_name}
              style={styles.userNameFont}
              numberOfLines={1}
            />
            <Text
              content={
                item?.state && item?.country_abbreviation
                  ? `${item?.state}, ${item?.country_abbreviation} · ${timeAgoShort(item?.time_ago)}`
                  : item?.state
                    ? `${item?.state} · ${timeAgoShort(item?.time_ago)}`
                    : `${timeAgoShort(item?.time_ago)}`
              }
              style={styles.headerDesc}
              numberOfLines={1}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={() => handleUnblock(item)}
          style={styles.followButton}>
          <Text content={'Unblock'} style={styles.buttonText} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RenderUser;
