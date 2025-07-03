import { BorderRadius, BorderWidth, Color, Spacing } from '@constants/common';
import globalStyles from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { LightTheme, DarkTheme } from '@styles/theme/theme';

interface CardProps {
    children?: React.ReactNode,
    cardStyle?: ViewStyle | null
  }

const Card = ({ children, cardStyle }: CardProps) => {
   const { theme } = useTheme();
     const styles = createStyles(theme);
   
  return (
    <View style={[globalStyles.cardBorder, styles.card, cardStyle]}>
      {children}
    </View>
  );
};
  
export const createStyles = (theme: typeof LightTheme | typeof DarkTheme) =>
  StyleSheet.create({ 
  card: {
    backgroundColor: theme.colors.background,
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
    marginBottom: Spacing.medium4,
  },
});
  
export default Card;
  
