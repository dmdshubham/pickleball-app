import NewCalendar from '@assets/images/newCalendar';
import Text from '@components/Text';
import { View } from 'react-native';
import { createStyles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const CalendarDateComponent = ({ date }: { date: string }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.container}>
      <NewCalendar />
      <Text content={date} style={styles.txt} />
    </View>
  );
};

export default CalendarDateComponent;
