import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { TitleWithShowAllProps } from './types';
import { createStyles } from './styles';
import Text from '@components/Text';
import { useTheme } from '@styles/theme/ThemeProvider';

const TitleWithShowAll: React.FC<TitleWithShowAllProps> = ({
  title,
  onShowAllPress,
  showButton = true,
}) => {
  const { themeMode, setThemeMode, theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Text content={title} style={styles.title} />
      {showButton ? (
        <TouchableOpacity onPress={onShowAllPress}>
          <Text content={'Labels.homeFeed.ShowAll'} style={styles.showAll} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default TitleWithShowAll;
