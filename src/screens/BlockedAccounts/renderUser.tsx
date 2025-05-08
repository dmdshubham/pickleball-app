import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import { default as React } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { timeAgoShort } from '@utils/commonUtils';
import { RootState } from '@redux/store';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Labels } from '@constants/labels';
import { Color, Timeout } from '@constants/common';
import { push } from '@utils/navUtils';
import { USER_PROFILE_OTHER } from '@constants/screens';

const RenderUser = ({
  item,
  handleUnblock,
  title = Labels.myAccount.unblock,
  style = {},
  onPressUser = null,
}: any) => {
  const { t } = useTranslation();
  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  function renderButton() {
    if (userData?.uuid === item?.uuid) {
      return null;
    }
    if (item?.is_blocked) {
      return (
        <View
          style={[
            styles.followButton,
            styles.followButtonNew,
            { backgroundColor: Color.chineseBlack },
          ]}>
          <Text content={Labels.contacts.blocked} style={styles.buttonText} />
        </View>
      );
    }
    if (title === Labels.myAccount.unblock) {
      return (
        <TouchableOpacity
          onPress={() => handleUnblock(item)}
          style={styles.followButton}>
          <Text content={title} style={styles.buttonText} />
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity
          style={[styles.followButtonNew]}
          onPress={() => handleUnblock(item)}>
          <Text
            content={t('Labels.contacts.block')}
            style={styles.followButtonText}
          />
        </TouchableOpacity>
      );
    }
  }

  return (
    <View>
      <View style={[styles.userprofileView, style]}>
        <TouchableOpacity
          style={styles.contentContainer}
          onPress={() => {
            if (onPressUser) {
              onPressUser();
              setTimeout(() => {
                push(USER_PROFILE_OTHER, {
                  userId: item?.uuid,
                });
              }, Timeout.timeout200);
            } else {
              push(USER_PROFILE_OTHER, {
                userId: item?.uuid,
              });
            }
          }}>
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
            {item?.state || item?.country_abbreviation || item?.time_ago ? (
              <Text
                content={
                  item?.state &&
                  item?.country_abbreviation &&
                  typeof item?.time_ago === 'number'
                    ? `${item?.state}, ${item?.country_abbreviation} · ${timeAgoShort(item?.time_ago)}`
                    : item?.state && item?.country_abbreviation
                      ? `${item?.state}, ${item?.country_abbreviation}`
                      : item?.state && typeof item?.time_ago === 'number'
                        ? `${item?.state} · ${timeAgoShort(item?.time_ago)}`
                        : item?.state
                          ? `${item?.state}`
                          : typeof item?.time_ago === 'number'
                            ? `${timeAgoShort(item?.time_ago)}`
                            : ''
                }
                style={styles.headerDesc}
                numberOfLines={1}
              />
            ) : null}
          </View>
        </TouchableOpacity>
        {renderButton()}
      </View>
    </View>
  );
};

export default RenderUser;
