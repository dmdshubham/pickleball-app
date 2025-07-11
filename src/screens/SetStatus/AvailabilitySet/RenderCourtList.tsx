import { Pink_heart } from '@assets/images';
import Text from '@components/Text';
import { View } from 'react-native';
import { createStyles } from './styles';
import { commonStyles } from '@styles/globalStyles';
import Icon from '@components/Icon';
import { faCheck } from '@fortawesome/pro-regular-svg-icons';
import { Color, IconSize } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';

export const RenderCourtList = (item: {
  courtName: string;
  isFav?: boolean;
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  return (
    <View style={styles.courtListView}>
      {item?.isFav ? (
        <Pink_heart />
      ) : (
        <View style={styles.courtFavHeading}>
          <Icon
            iconName={faCheck}
            size={IconSize.small}
            color={theme?.dark ? Color.black : Color.white}
          />
        </View>
      )}
      <Text
        content={item?.court?.court_name}
        style={[globalStyles.secondaryText, globalStyles.marfinLeft8]}
      />
    </View>
  );
};
