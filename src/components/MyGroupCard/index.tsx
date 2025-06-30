import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import styles, { createStyles1 } from './styles';
import Text from '@components/Text';
import { MyGroupCardProps } from './Types';
import { DefaultUserImg } from '@assets/images';
import { useTranslation } from 'react-i18next';
import { Color, CountInt, Dimension, Height } from '@constants/common';
import OverlappingProfileCircles from '@components/OverlappingProfileCircles';
import RightChevron from '@assets/images/rightChevron';
import { navigate } from '@utils/navUtils';
import { GROUP_FRIENDS } from '@constants/screens';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { useTheme } from '@styles/theme/ThemeProvider';

const MyGroupCard: React.FC<MyGroupCardProps> = item => {
  const { t } = useTranslation();
  const { setGroupInfo } = useCreateNewGroup();
  const searchGroupItem = () => {
    setGroupInfo(item);
    navigate(GROUP_FRIENDS);
  };
  const { theme } = useTheme();
  const styles = createStyles1(theme);
  return (
    <TouchableOpacity
      onPress={searchGroupItem}
      style={styles.userItem}
      key={item?.id}>
      {item?.group_image ? (
        <Image
          source={{ uri: item?.group_image }}
          style={[styles.imageWrapper, styles.avatar]}
        />
      ) : (
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </View>
      )}
      <View style={styles.borderLine}>
        <View style={styles.innnerView}>
          <Text
            style={styles.name}
            content={item?.group_name ?? ''}
            numberOfLines={1}
            ellipsizeMode="tail"
          />
          <Text
            style={styles.details}
            content={`${item?.member_images?.length ?? CountInt.count0} ${t('Labels.homeFeed.Friends')}`}
          />
        </View>
        {(item?.member_images ?? [])?.length > CountInt.count0 ? (
          <OverlappingProfileCircles
            images={item?.member_images ?? []}
            imageDimension={Dimension.xSmall1}
          />
        ) : null}
        <RightChevron
          color={theme.colors.textActive}
          height={Height.height14}
          width={Height.height14}
          style={styles.arrowIcon}
        />
      </View>
    </TouchableOpacity>
  );
};

export default MyGroupCard;
