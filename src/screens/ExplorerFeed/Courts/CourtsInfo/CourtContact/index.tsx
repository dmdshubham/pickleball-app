import React from 'react';
import { Pressable, View } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { Location_marker, Phone, WebSite } from '@assets/images';
import { openDialer, openInExternalBrowser } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';
import { Color, Dimension } from '@constants/common';

const CourtContact = ({ courtInfo }) => {
  const openWebView = (webUrl: string) => {
    navigate(WEBVIEW, {
      url: webUrl,
    });
  };

  return (
    <View style={styles.container}>
      {courtInfo?.phone && (
        <View style={styles.contactRow}>
          <Phone />
          <Pressable onPress={() => openDialer(courtInfo.phone)}>
            <Text content={courtInfo.phone} style={styles.contactContent} />
          </Pressable>
        </View>
      )}
      {courtInfo?.website && (
        <Pressable onPress={() => openInExternalBrowser(courtInfo?.website)}>
          <View style={styles.contactRow}>
            <WebSite />
            <Text content={courtInfo.website} style={styles.contactContent} />
          </View>
        </Pressable>
      )}
      {courtInfo?.full_address && (
        <View style={styles.contactRow}>
          <Location_marker
            color={Color.arcticLime}
            width={Dimension.xSmall1}
            height={Dimension.xSmall1}
          />
          <Text
            content={courtInfo.full_address}
            style={styles.contactContent}
          />
        </View>
      )}
    </View>
  );
};

export default CourtContact;
