import { View, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected, LocBlack } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import { Labels } from '@constants/labels';

const ListItem = ({ item, screen }: ListItemProps) => {
  return (
    <View style={styles.listItemView}>
      <View style={styles.listFirstItemView}>
        {screen === Labels.setStatus.Your_Fav_Courts ?
          <FavouriteSelected />
          :
          <LocBlack />
        }
        <Text
          content={item?.name}
          fontFamily={Fonts.workSansSemiBold}
          fontSize={FontSizes.fontMedium1}
          style={styles.textStyle}
        />
      </View>
      <TouchableOpacity onPress={() => { }} style={styles.checkButton} />
    </View>
  );
};

export default ListItem;
