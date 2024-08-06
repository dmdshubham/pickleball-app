import { View } from 'react-native';
import { styles } from './styles';
import { FavouriteSelected } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { ListItemProps } from '../Types/types';
import { Labels } from '@constants/labels';

const ListItem = ({ item, screen }: ListItemProps) => (
  <View style={styles.listItemView}>
    {screen === Labels.setStatus.Fav_Courts ?
      <FavouriteSelected />
      :
      null
    }
    <Text
      content={item.name}
      fontFamily={Fonts.workSansSemiBold}
      fontSize={FontSizes.fontMedium1}
      style={screen === Labels.setStatus.Fav_Courts ? styles.textStyle : {}}
    />
  </View>
);

export default ListItem;
