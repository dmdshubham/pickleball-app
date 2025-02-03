import { View } from "react-native";
import Text from "@components/Text";
import { CellTextComponentTypes } from "@screens/BracketBuilder/types";

export const CellTextComponent = ({
  title,
  style,
  titleStyle,
  color,
  fontFamily,
  fontSize,
  onLayout,
}: CellTextComponentTypes) => {
  return (
    <View onLayout={onLayout} style={style}>
      <Text
        color={color}
        fontSize={fontSize}
        fontFamily={fontFamily}
        content={title}
        style={titleStyle}
      />
    </View>
  );
};