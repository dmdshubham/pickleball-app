import React from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { InviteLinkProps } from './types';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { Fonts, FontSizes } from '@constants/common';
import { LinkIcon, ShareIcon } from '@assets/images';

const InviteLink = ({ link }: InviteLinkProps) => {
  const shareLink = () => {
    Linking.openURL(link);
  };

  return (
    <View style={styles.container}>
      <Text 
        content={Labels.gameInvite.InviteLink} 
        fontSize={FontSizes.fontMedium1}
        fontFamily={Fonts.workSansMedium}
      />
      <View style={styles.linkContainer}>
        <View style={styles.rowCenter}>
          <LinkIcon />
          <Text 
            content={link} 
            fontSize={FontSizes.fontSmall4}
            fontFamily={Fonts.workSansRegular}
            style={styles.linkText} 
          />
        </View>
        <TouchableOpacity onPress={shareLink} style={styles.iconButton}>
          <ShareIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
};



export default InviteLink;
