import { FavouriteUnselected, FavouriteSelected } from '@assets/images';
import Card from '@components/Card';
import Text from '@components/Text';
import { Color, Fonts, FontSizes } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../styles';
import { isWithinOpenHours } from '@utils/commonUtils';
import { Court } from '../../../types/common';
import { useFavCourtLocation } from '@redux/hooks/useFavCourtLocation';
import { useEffect } from 'react';

interface ListItemProps {
  item: Court;
  handleToggleFavourite: (id: string) => void;
  favCourtIds: Object;
}

const ListItem = ({
  item,
  handleToggleFavourite,
  favCourtIds,
}: ListItemProps) => {
  return (
    <Card>
      <View style={styles.cardTextItem}>
        <Text
          content={item.name}
          color={Color.white}
          fontSize={FontSizes.fontMedium5}
          fontFamily={Fonts.workSansMedium}
          style={styles.courtNameText}
        />
        <TouchableOpacity onPress={() => handleToggleFavourite(item.court_id)}>
          {favCourtIds.includes(item.court_id) ? (
            <FavouriteSelected />
          ) : (
            <FavouriteUnselected />
          )}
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
            },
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
