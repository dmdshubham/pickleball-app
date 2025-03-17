import { Fonts, FontSizes } from '@constants/common';
import { styles } from './styles';
import { View } from 'react-native';
import NotPlaying from '@assets/images/notPlaying';
import Text from '@components/Text';

const NoDataComponent = ({ noDataText }: { noDataText: string }) => (
  <View style={styles.noData}>
    <NotPlaying />
    <Text
      content={noDataText}
      fontFamily={Fonts.workSansRegular}
      fontSize={FontSizes.fontMedium1}
      style={styles.noDataText}
    />
  </View>
);

export default NoDataComponent;
