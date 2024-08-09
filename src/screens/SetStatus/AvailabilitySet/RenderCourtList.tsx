import { Pink_heart } from '@assets/images';
import Text from '@components/Text';
import { View } from 'react-native';
import { styles } from './styles';
import globalStyles from '@styles/globalStyles';
import Icon from '@components/Icon';
import { faCheck } from '@fortawesome/pro-regular-svg-icons';
import { Color, IconSize } from '@constants/common';

export const RenderCourtList = (item: {
  courtName: string;
  isFav?: boolean;
}) => {
  return (
    <View style={styles.courtListView}>
      {item.isFav ? (
        <Pink_heart />
      ) : (
        <View
          style={[
            styles.courtFavHeading,
            { marginLeft: 3, marginRight: 2, marginTop: 2 },
          ]}>
          <Icon iconName={faCheck} size={IconSize.small} color={Color.black} />
        </View>
      )}
      <Text
        content={item.courtName}
        style={[globalStyles.secondaryText, globalStyles.marfinLeft8]}
      />
    </View>
  );
};
