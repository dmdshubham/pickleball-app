import { FavouriteUnselected } from "@assets/images"
import Card from "@components/Card"
import Text from "@components/Text"
import { Color, Fonts, FontSizes, FontWeight } from "@constants/common"
import { View } from "react-native"
import { styles } from './styles';

const ListItem = ({ item }) => (
    <Card>
        <View style={styles.cardTextItem}>
            <Text
                content={item.name}
                color={Color.white}
                fontSize={FontSizes.fontMedium5}
                fontWeight={FontWeight.medium}
                fontFamily={Fonts.workSans}
                style={styles.courtNameText}
            />
            <FavouriteUnselected />
        </View>
        <Text
            content={`Opens ${item.open_hours.monday}`}
            color={Color.white}
            fontSize={FontSizes.fontMedium3}
            fontWeight={FontWeight.medium}
            fontFamily={Fonts.workSans}
            style={styles.opensText}
        />
        <Text
            content={item.paymentType}
            color={Color.white}
            fontSize={FontSizes.fontSmall2}
            fontWeight={FontWeight.normal}
            fontFamily={Fonts.sfPro}
        />
    </Card>
)


export default ListItem