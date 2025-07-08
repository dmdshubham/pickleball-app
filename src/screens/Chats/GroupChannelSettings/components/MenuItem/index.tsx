import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { RightArrow } from '@assets/images';
import { Spacing } from '@constants/common';
import { createStyles } from './styles';
import { GroupSettingsMenuItem } from './types';
import { t } from 'i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

const MenuItem = ({
  item,
  handlePress,
  totalMembers,
}: {
  item: GroupSettingsMenuItem;
  handlePress: (val: string) => void;
  totalMembers?: number;
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <TouchableOpacity
      style={[styles.menuItem]}
      onPress={() => handlePress(item?.key)}>
      <View style={[styles.rowCenter]}>
        <View style={styles.menuIconView}>{item?.icon}</View>
        <Text content={item?.label} style={styles.menuTextStyle} />
      </View>
      {item?.subtitle ? (
        <View style={styles.rowCenter}>
          <Text
            content={
              String(totalMembers) + ' ' + t('Labels.gameScreen.players') ?? ''
            }
            style={styles.menuSubTextStyle}
          />
          <RightArrow
            color={theme.colors.textActive}
            height={Spacing.large4}
            width={Spacing.large4}
          />
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
export default MenuItem;
