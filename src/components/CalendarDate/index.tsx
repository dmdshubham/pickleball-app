import NewCalendar from '@assets/images/newCalendar';
import Text from '@components/Text';
import { TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const CalendarDateComponent = ({
  onPress,
  date,
}: {
  onPress: () => void;
  date: string;
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <NewCalendar
        fill={theme.colors.borderWhite}
        stroke={theme.colors.borderWhite}
      />
      <Text content={date} style={styles.txt} />
    </TouchableOpacity>
  );
};

export default CalendarDateComponent;
