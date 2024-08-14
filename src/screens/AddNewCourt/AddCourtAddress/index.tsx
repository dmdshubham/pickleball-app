import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import Text from '@components/Text';

const AddCourtAddress = () => {

  return (
    <SafeAreaView style={styles.container}>
      <Text 
        content={'Address View'} 
      />
    </SafeAreaView>
  );
};
export default AddCourtAddress;
