import React from 'react';
import { View } from 'react-native';
import Text from '@components/Text';
import { styles } from './styles';
import { Phone, WebSite } from '@assets/images';

const CourtContact = ({ courtInfo }) => {
  return (
    <>
      <View style={styles.contactRow}>
        <WebSite />
        <Text content={courtInfo.website} style={styles.contactContent} />
      </View>
      <View style={styles.contactRow}>
        <Phone />
        <Text content={courtInfo.phone} style={styles.contactContent} />
      </View>
    </>
  );
};

export default CourtContact;
