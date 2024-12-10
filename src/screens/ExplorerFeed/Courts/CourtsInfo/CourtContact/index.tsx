import React from 'react';
import { Pressable, View } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { Phone, WebSite } from '@assets/images';
import { openDialer } from '@utils/commonUtils';
import { navigate } from '@utils/navUtils';
import { WEBVIEW } from '@constants/screens';

const CourtContact = ({ courtInfo }) => {
  const openWebView = (webUrl: string) => {
    navigate(WEBVIEW, {
      url: webUrl,
    });
  };

  return (
    <>
      {courtInfo?.website && (
        <Pressable onPress={() => openWebView(courtInfo?.website)}>
          <View style={styles.contactRow}>
            <WebSite />
            <Text content={courtInfo.website} style={styles.contactContent} />
          </View>
        </Pressable>
      )}
      {courtInfo?.phone && (
        <View style={styles.contactRow}>
          <Phone />
          <Pressable onPress={() => openDialer(courtInfo.phone)}>
            <Text content={courtInfo.phone} style={styles.contactContent} />
          </Pressable>
        </View>
      )}
    </>
  );
};

export default CourtContact;
