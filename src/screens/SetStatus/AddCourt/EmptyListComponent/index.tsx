import { View, ActivityIndicator } from 'react-native';
import { Color, LoaderSize } from '@constants/common';
import { EmptyListComponentProps } from '../Types/types';
import { styles } from './styles';

const EmptyListComponent = ({ loading }: EmptyListComponentProps) => {
  return (
    <>
      {loading ? (
        <View style={styles.indicatorWrapper}>
          <ActivityIndicator color={Color.white} size={LoaderSize.Large} />
        </View>
      ) : null}
    </>
  );
};

export default EmptyListComponent;
