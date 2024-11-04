import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected, LocBlack, RadioSelected, RadioUnseleted } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import { Labels } from '@constants/labels';

const ListItem = ({ item, screen, handleSelectCourt, selectedCourts }: ListItemProps) => {

  return (
    <View style={styles.listItemView}>
      <View style={styles.listFirstItemView}>
        {screen === Labels.setStatus.Your_Fav_Courts ? (
          <FavouriteSelected />
        ) : (
          <LocBlack />
        )}
        <Text
          content={item?.court_name}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium1}
          style={styles.textStyle}
        />
      </View>
      <TouchableOpacity onPress={() => handleSelectCourt(item?.court_name)}>
        {selectedCourts.includes(item.court_name) ? <RadioSelected /> : <RadioUnseleted/>}
      </TouchableOpacity>
    </View>
  );
};

export default ListItem;
