import { Location_marker, Phone, WebSite } from '@assets/images';
import Text from '@components/Text';
import TouchableOpacity from '@components/Touchable';
import { Color, Dimension, Durations, ToastEnumType } from '@constants/common';
import { Labels } from '@constants/labels';
import {
  alertBox,
  getUserAddress,
  isValidUrl,
  openDialer,
} from '@utils/commonUtils';
import React from 'react';
import { Linking, Pressable, View } from 'react-native';
import { styles } from './styles';
import { ShowGlobalToast } from '@utils/toastProvider';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

const CourtContact = ({ courtInfo }) => {
  const { theme } = useTheme();
  const openLink = (item: string) => {
    const link = item;
    if (!link || !isValidUrl(link)) {
      ShowGlobalToast(
        t('Labels.addCourt.viewWebsiteError'),
        ToastEnumType.warning,
        Durations.High,
      );
      return;
    }
    Linking.openURL(link);
  };

  return (
    <View style={styles.container}>
      {courtInfo?.phone && (
        <View style={styles.contactRow}>
          <Phone color={theme.colors.primary} />
          <Pressable onPress={() => openDialer(courtInfo.phone)}>
            <Text
              content={
                courtInfo?.country_code
                  ? courtInfo?.country_code + ' ' + courtInfo?.phone
                  : courtInfo?.phone
              }
              style={styles.contactContent}
            />
          </Pressable>
        </View>
      )}
      {courtInfo?.website && (
        <TouchableOpacity onPress={() => openLink(courtInfo?.website)}>
          <View style={styles.contactRow}>
            <WebSite color={theme.colors.primary} />
            <Text content={courtInfo?.website} style={styles.contactContent} />
          </View>
        </TouchableOpacity>
      )}
      <View style={styles.contactRow}>
        <Location_marker
          color={theme.colors.primary}
          width={Dimension.xSmall1}
          height={Dimension.xSmall1}
        />
        <View>
          <Text
            content={courtInfo?.street_address}
            style={styles.contactContent}
            numberOfLines={1}
          />
          <Text
            content={getUserAddress(courtInfo)}
            style={styles.contactContent}
          />
          <Text content={courtInfo?.zipcode} style={styles.contactContent} />
        </View>
      </View>
    </View>
  );
};

export default CourtContact;
