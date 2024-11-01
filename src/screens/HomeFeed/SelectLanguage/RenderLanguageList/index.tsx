import Text from '@components/Text';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import CheckYello from '@assets/images/checkYellow';
import { Color, Spacing } from '@constants/common';
import { RenderLanguageListProps } from '../types';

const RenderLanguageList = ({ item, selectItem }: RenderLanguageListProps) => {
  return (
    <TouchableOpacity
      onPress={() => selectItem(item.code)}
      style={[styles.container, item?.isSelect ? styles.iselectedTab : null]}>
      <View>
        <Text content={item.language} style={styles.languageTxt} />
        <Text content={item.country} style={styles.countryTxt} />
      </View>
      <View
        style={
          item?.isSelect ? styles.checkBoxStyle : styles.unCheckedBoxStyle
        }>
        {item?.isSelect ? (
          <CheckYello
            height={Spacing.medium2}
            width={Spacing.medium2}
            color={Color.white}
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default RenderLanguageList;
