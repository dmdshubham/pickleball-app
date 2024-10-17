import { FavouriteUnselected, FavouriteSelected } from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../../../screens/ProfileFavCourts/styles';
import { isWithinOpenHours } from '@utils/commonUtils';
import { Court } from '../../../types/common';
import { Labels } from '@constants/labels';

interface ListItemProps {
  item: Court;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: object;
}

const ListItem = ({
  item,
  handleToggleFavourite,
  favCourtIds,
}: ListItemProps) => {
  const checkIfFav = (): boolean => {
    return favCourtIds?.locations ? favCourtIds?.locations?.some(
      (location: { location_id: number }) => location.location_id === item.location_id
    ) : favCourtIds?.includes(item.location_id);
  };
  
  return (
    <Card cardStyle={checkIfFav() ? styles.favItemBorder : styles.defaultBorder}>
      <View style={styles.cardTextItem}>
        <Text
          content={item.court_name}
          color={Color.white}
          fontSize={FontSizes.fontMedium5}
          fontFamily={Fonts.workSansMedium}
          style={styles.courtNameText}
        />
        <TouchableOpacity onPress={() => handleToggleFavourite(item.location_id)}>
          {checkIfFav() ? (
            <FavouriteSelected />
          ) : (
            <FavouriteUnselected />
          )}
        </TouchableOpacity>
      </View>
      {item.open_hours ? 
        <Text
          content={`${Labels.common.Opens} ${item.open_hours.monday}`}
          links={[
            {
              text: Labels.common.Opens,
              onPress: () => {},
              style: {
                color: isWithinOpenHours(item.open_hours)
                  ? Color.arcticLime
                  : Color.white,
              },
            },
          ]}
          color={Color.white}
          fontSize={FontSizes.fontMedium3}
          fontFamily={Fonts.workSansMedium}
          style={styles.opensText}
        /> : null}
      {item.badges ? <Text
        content={item.badges}
        color={Color.white}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
      /> : null }
    </Card>
  );
};

export default ListItem;
