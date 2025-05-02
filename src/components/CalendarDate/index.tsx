import NewCalendar from '@assets/images/newCalendar';
import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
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
      <NewCalendar />
      <Text content={date} style={styles.txt} />
    </TouchableOpacity>
  );
};

export default CalendarDateComponent;
