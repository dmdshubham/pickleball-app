import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import Text from '@components/Text';
import { default as React } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { extractAddress, maskPhone } from '@utils/commonUtils';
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
            styles.smallWidth,
            styles.noHorizontalPadding,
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
          style={[styles.followButton, styles.smallHorizontalPadding]}>
          <Text content={title} style={styles.buttonText} />
        </TouchableOpacity>
      );
    } else {
      return (
        <TouchableOpacity
          style={[
            styles.followButtonNew,
            styles.smallWidth,
            styles.noHorizontalPadding,
          ]}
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
            {item?.phone_full ? (
              <Text
                content={maskPhone(item?.phone_full)}
                style={styles.headerDesc}
                numberOfLines={1}
              />
            ) : null}

            {item?.city ||
            item?.state_abbreviation ||
            item?.country_abbreviation ||
            item?.time_ago ? (
              <Text
                content={extractAddress(item)}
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
