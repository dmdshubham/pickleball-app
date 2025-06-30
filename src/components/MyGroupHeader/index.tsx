import React from 'react';
import { View, Image } from 'react-native';
import { createStyles2 } from './styles';
import Text from '@components/Text';
import { DefaultUserImg } from '@assets/images';
import { MyGroupCardProps } from '@components/MyGroupCard/Types';
import { useTheme } from '@styles/theme/ThemeProvider';

const MyGroupHeader: React.FC<MyGroupCardProps> = ({
  group_name,
  group_image,
}) => {
  const { theme } = useTheme();
  const styles = createStyles2(theme);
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
