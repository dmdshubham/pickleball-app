import { View, TextInput } from 'react-native';
import { styles } from './styles';
import { Labels } from '@constants/labels';
import Text from '@components/Text';
import { Color } from '@constants/common';

const CourtNameNumberView = () => {

  return (
    <View>
      <Text
        content={Labels.addCourt.Court_Name}
        style={styles.courtName}
      />
      <TextInput
        style={styles.courtNameInput}
        placeholder={Labels.addCourt.Court_Ex}
        placeholderTextColor={Color.dimGray}
      />
      <Text
        content={Labels.addCourt.Number}
        style={styles.courtName}
      />
      <TextInput
        style={styles.courtNameInput}
        placeholderTextColor={Color.dimGray}
      />
    </View>
  );
};

export default CourtNameNumberView;
