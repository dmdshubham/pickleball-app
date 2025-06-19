import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { TitleWithShowAllProps } from './types';
import { createStyles } from './styles';
import { useTheme } from '@react-navigation/native';
import Text from '@components/Text';

const TitleWithShowAll: React.FC<TitleWithShowAllProps> = ({
  title,
  onShowAllPress,
}) => {
  const { themeMode, setThemeMode, theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Text content={title} style={styles.title} />
      <TouchableOpacity onPress={onShowAllPress}>
        <Text content={'Labels.homeFeed.ShowAll'} style={styles.showAll} />
      </TouchableOpacity>
    </View>
  );
};

export default TitleWithShowAll;
