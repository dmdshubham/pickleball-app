import { BorderRadius, BorderWidth, Color, Spacing } from '@constants/common';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface CardProps {
    children?: React.ReactNode,
    cardStyle?: ViewStyle | null
  }

const Card = ({ children, cardStyle }: CardProps) => {
  return (
    <View style={[styles.card, cardStyle]}>
      {children}
    </View>
  );
};
  
const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.chineseBlack,
    padding: Spacing.medium4,
    borderRadius: BorderRadius.medium4,
    marginBottom: Spacing.medium4,
    borderWidth: BorderWidth.extraSmall03,
    borderColor: Color.aquaMarine1,
  },
});
  
export default Card;
  
