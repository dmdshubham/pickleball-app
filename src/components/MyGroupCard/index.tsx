import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import styles from './styles';
import Text from '@components/Text';
import { MyGroupCardProps } from './Types';
import { DefaultUserImg } from '@assets/images';
import { useTranslation } from 'react-i18next';
import { Color, CountInt, Dimension, Height } from '@constants/common';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import RightChevron from '@assets/images/rightChevron';

const MyGroupCard: React.FC<MyGroupCardProps> = ({
  id,
  created_by_uuid,
  group_name,
  group_image,
  created_at,
  updated_at,
  channel_url,
  member_images,
  imageViewStyle = {},
  logoStyle = {},
  onPress = () => {},
  customStyle = {},
}) => {
  const { t } = useTranslation();
  return (
    <TouchableOpacity onPress={onPress} style={styles.userItem}>
      {group_image ? (
        <TouchableOpacity onPress={onPress}>
          <Image
            source={{ uri: group_image }}
            style={[styles.imageWrapper, styles.avatar]}
          />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={onPress}
          style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </TouchableOpacity>
      )}
      <View style={styles.borderLine}>
        <TouchableOpacity onPress={onPress} style={styles.innnerView}>
          <Text
            style={styles.name}
            content={group_name ?? ''}
            numberOfLines={1}
            ellipsizeMode="tail"
          />
          <Text
            style={styles.details}
            content={`${member_images?.length ?? CountInt.count0} ${t('Labels.homeFeed.Friends')}`}
          />
        </TouchableOpacity>
        <OverlappingProfileCircles
          images={member_images ?? []}
          imageDimension={Dimension.xSmall1}
        />
        <RightChevron
          color={Color.white}
          height={Height.height14}
          width={Height.height14}
          style={styles.arrowIcon}
        />
      </View>
    </TouchableOpacity>
  );
};

export default MyGroupCard;
