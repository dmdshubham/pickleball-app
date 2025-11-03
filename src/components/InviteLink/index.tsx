import React from 'react';
import { View, TouchableOpacity, Share } from 'react-native';
import { InviteLinkProps } from './types';
import Text from '@components/Text';
import { createStyles } from './styles';
import {
  Fonts,
  FontSizes,
  FontWeight,
} from '@constants/common';
import { CrossIcon, LinkIcon, ShareIcon } from '@assets/images';
import { isAndroid } from '@constants/platform';
import { useTheme } from '@styles/theme/ThemeProvider';
import ShareIconNew from '@assets/images/shareIconNew';

const InviteLink = ({ link, title, style, handleClose, shareMessage }: InviteLinkProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const shareLink = async () => {
    let shareMessageWithLink = `${shareMessage}\n`
    if(isAndroid) {
      shareMessageWithLink += link;
    }
    const result = await Share.share({
      message: shareMessageWithLink ?? "",
      url: link,
    });
  };

  return (
    <>
      <View style={styles.titleContainer}>
        <Text
          content={title ? title : 'Labels.gameInvite.InviteLink'}
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansSemiBold}
          fontWeight={FontWeight.semiBold}
        />
        {handleClose && (
          <TouchableOpacity onPress={handleClose}>
            <CrossIcon color={theme.colors.text} />
          </TouchableOpacity>
        )}
      </View>

      <View style={[styles.linkContainer, style]}>
        <View style={styles.rowCenter}>
          <LinkIcon color={theme.colors.primary} />
          <Text
            content={link}
            fontSize={FontSizes.fontSmall4}
            fontFamily={Fonts.workSansRegular}
            style={styles.linkText}
            numberOfLines={1}
          />
        </View>
        <TouchableOpacity onPress={shareLink} style={styles.iconButton}>
          <ShareIconNew color={theme.colors.textInActive} />
        </TouchableOpacity>
      </View>
    </>
  );
};

export default InviteLink;
