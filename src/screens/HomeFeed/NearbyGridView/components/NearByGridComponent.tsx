import { TouchableOpacity, View } from "react-native"
import { styles } from "./styles"
import Text from "@components/Text"
import { CountString, Dimension, Fonts, FontSizes } from "@constants/common"
import { NearByGridComponentProps } from "./types"

const NearByGridComponent = ({count, title, icon, onGridPress}: NearByGridComponentProps) => {
  return (
    <TouchableOpacity
      onPress={onGridPress}
      disabled={count == CountString.count0}
      style={styles.squareView}>
      <View style={styles.imageView}>
        <Text
          content={count}
          fontFamily={Fonts.workSansMedium}
          fontSize={Dimension.medium3}
        />
        {icon}
      </View>
      <Text
        content={title}
        fontFamily={Fonts.workSansMedium}
        fontSize={FontSizes.fontMedium3}
      />
    </TouchableOpacity>
  )
}

export default NearByGridComponent;