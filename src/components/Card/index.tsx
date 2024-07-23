import { BorderRadius, Color, Spacing } from "@constants/common";
import { StyleSheet, View } from "react-native";

interface CardProps {
    children?: any,
  }

const Card = ({ children }: CardProps) => {
    return (
      <View style={styles.card}>
        {children}
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    card: {
      backgroundColor: Color.greyDark,
      padding: Spacing.medium4,
      borderRadius: BorderRadius.medium4,
      marginBottom: Spacing.medium4,
    },
  });
  
  export default Card;
  