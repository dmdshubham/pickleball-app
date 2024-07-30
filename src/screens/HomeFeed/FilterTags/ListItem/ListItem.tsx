import React from 'react';
import { TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { White_x } from '@assets/images';
import Text from '@components/Text';
import { Fonts, FontSizes, Color, BorderWidth } from '@constants/common';
import { ListItemProps } from '../Types/types';

const ListItem = ({ item, setListData, index, data }: ListItemProps) => {
  const tagClick = () => {
    const arr = data.map((itemm: any, indexx: number) => {
      if (index === indexx) {
        return { title: itemm.title, isSelected: !itemm.isSelected };
      } else {
        return itemm;
      }
    });
    setListData(arr);
  };

  return (
    <TouchableOpacity
      onPress={() => tagClick()}
      style={[
        styles.tagView,
        {
          backgroundColor: item.isSelected ? Color.iris : Color.black,
          borderWidth: item.isSelected
            ? BorderWidth.extraSmall
            : BorderWidth.small1,
        },
      ]}>
      <Text
        content={item.title}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium1}
      />
      {item.isSelected ? <White_x /> : null}
    </TouchableOpacity>
  );
};

export default ListItem;
