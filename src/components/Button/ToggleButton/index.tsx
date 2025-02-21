import { View } from 'react-native';
import Button from '../index';
import { ButtonRole, Color } from '@constants/common';
import { ToggleButtons } from '@enums/ENUM';
import { styles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

interface ToggleButtonProps {
  isListView: boolean;
  toggleView: () => void;
  bottomPosition?: number;
}

const ToggleButton = ({
  isListView,
  toggleView,
  bottomPosition = 120,
}: ToggleButtonProps) => {
  const { theme } = useTheme();
  return (
    <View
      style={[
        styles.toggleButton,
        {
          bottom: bottomPosition,
        },
      ]}>
      <Button
        title={
          isListView ? 'ToggleButtons.VIEW_MAP' : 'ToggleButtons.VIEW_LIST'
        }
        onPress={toggleView}
        color={theme.colors.textActive}
        role={ButtonRole.primary}
      />
    </View>
  );
};

export default ToggleButton;
