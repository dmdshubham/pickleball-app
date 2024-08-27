import { FavouriteUnselected, FavouriteSelected } from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../styles';
import { toggleFavourite } from '@redux/reducers/courtsSlice';
import { useDispatch } from 'react-redux';
import { isWithinOpenHours } from '@utils/commonUtils';
import { Court } from '../../../types/common';

interface ListItemProps {
  item: Court;
}

const ListItem = ({ item }: ListItemProps) => {
  const dispatch = useDispatch();
  const handleToggleFavourite = () => dispatch(toggleFavourite(item.court_id));

  return (
    <Card cardStyle={item.isFav ? styles.favItemBorder : null}>
      <View style={styles.cardTextItem}>
        <Text
          content={item.name}
          color={Color.white}
          fontSize={FontSizes.fontMedium5}
          fontFamily={Fonts.workSansMedium}
          style={styles.courtNameText}
        />
        <TouchableOpacity onPress={handleToggleFavourite}>
          {item.isFav ? <FavouriteSelected /> : <FavouriteUnselected />}
        </TouchableOpacity>
      </View>
      <Text
        content={`Opens ${item.open_hours.monday}`}
        links={[
          {
            text: 'Opens',
            onPress: () => {},
            style: {
              color: isWithinOpenHours(item.open_hours)
                ? Color.arcticLime
                : Color.white,
            }, // TODO: need to check API data and accordingly will modify the function
          },
        ]}
        color={Color.white}
        fontSize={FontSizes.fontMedium3}
        fontFamily={Fonts.workSansMedium}
        style={styles.opensText}
      />
      <Text
        content={item.paymentType}
        color={Color.white}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
      />
    </Card>
  );
};

export default ListItem;
