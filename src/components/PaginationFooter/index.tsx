import Text from '@components/Text';
import { Color, LoaderSize } from '@constants/common';
import { ActivityIndicator, View } from 'react-native';
import { styles } from './styles';
import { Labels } from '@constants/labels';

const PaginationFooter = () => {
  return (
    <View style={styles.footerLoader}>
      <ActivityIndicator size={LoaderSize.Large} color={Color.arcticLime} />
      <Text content={Labels.setStatus.Loading_More} style={styles.footerText} />
    </View>
  );
};

export default PaginationFooter;
