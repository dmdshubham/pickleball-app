import React from 'react';
import { View, Image } from 'react-native';
import styles from './styles';
import Text from '@components/Text';
import { DefaultUserImg } from '@assets/images';
import { MyGroupCardProps } from '@components/MyGroupCard/Types';

const MyGroupHeader: React.FC<MyGroupCardProps> = ({
  group_name,
  group_image,
}) => {
  return (
    <View style={styles.userItem}>
      {group_image ? (
        <Image
          source={{ uri: group_image }}
          style={[styles.imageWrapper, styles.avatar]}
        />
      ) : (
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </View>
      )}
      <View style={styles.borderLine}>
        <Text
          style={styles.name}
          content={group_name ?? ''}
          numberOfLines={2}
          ellipsizeMode="tail"
        />
      </View>
    </View>
  );
};

export default MyGroupHeader;
