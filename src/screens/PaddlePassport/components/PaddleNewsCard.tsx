import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { Fonts, FontSizes, Height, ResizeMode } from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { navigate } from '@utils/navUtils';
import { PADDLE_PASSPORT } from '@constants/screens';
import { DefaultUserImg, PaddleIcon } from '@assets/images';
import { PaddleNewsCardProps } from '../types';
import { useTranslation } from 'react-i18next';

const PaddleNewsCard = (PaddleNewsCardDetails: PaddleNewsCardProps) => {
  const { isOthers, userDetails, paddleDetails } = PaddleNewsCardDetails;
  const { userName, userId, imageUrl } = userDetails;
  const paddleIconLink = paddleDetails?.image ?? '';
  const getTitle = () => {
    return isOthers
      ? `${userName} ${Labels.paddlePassport.FriendAddedPaddle}`
      : Labels.paddlePassport.AddedPaddle;
  };
  const { t } = useTranslation();

  const getOpenPassportTitle = () => {
    return isOthers
      ? `${t('Labels.paddlePassport.Open')} ${userName}'s ${t('Labels.paddlePassport.Passport')}`
      : `${t('Labels.paddlePassport.Open')} ${t('Labels.paddlePassport.Passport')}`;
  };

  const openPassport = () => {
    navigate(PADDLE_PASSPORT);
  };

  return (
    <View style={styles.newsContainer}>
      {isOthers ? (
        <View style={styles.overlapView}>
          <TouchableOpacity onPress={() => {}} style={styles.whiteCircle}>
            {imageUrl ? (
              <Image
                source={{ uri: imageUrl }}
                resizeMode={ResizeMode.cover}
                style={styles.userImageUrl}
              />
            ) : (
              <DefaultUserImg />
            )}
          </TouchableOpacity>
          <View style={[styles.whiteCircle, styles.overlapPaddle]}>
            <PaddleIcon height={Height.height30} width={Height.height30} />
          </View>
        </View>
      ) : null}
      <View
        style={[styles.newsTextContainer, isOthers ? styles.leftMargin : null]}>
        <Text
          content={getTitle()}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium3}
        />
        <TouchableOpacity onPress={openPassport}>
          <Text
            content={getOpenPassportTitle()}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontSmall2}
            style={styles.openPassport}
          />
        </TouchableOpacity>
      </View>
      {!isOthers ? (
        <View style={styles.whiteCircle}>
          {paddleIconLink ? (
            <Image
              source={{ uri: paddleIconLink }}
              height={Height.height30}
              width={Height.height30}
            />
          ) : (
            <PaddleIcon height={Height.height30} width={Height.height30} />
          )}
        </View>
      ) : null}
    </View>
  );
};

export default PaddleNewsCard;
