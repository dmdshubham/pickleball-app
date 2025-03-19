import { Fonts, FontSizes } from '@constants/common';
import { styles } from './styles';
import { View } from 'react-native';
import NotPlaying from '@assets/images/notPlaying';
import Text from '@components/Text';
import { ReactNode } from 'react';

const NoDataComponent = ({ noDataText, noDataIcon }: { noDataText: string, noDataIcon?: ReactNode }) => (
  <View style={styles.noData}>
    {noDataIcon ? noDataIcon : <NotPlaying />}
    <Text
      content={noDataText}
      fontFamily={Fonts.workSansRegular}
      fontSize={FontSizes.fontMedium1}
      style={styles.noDataText}
    />
  </View>
);

export default NoDataComponent;
