import { TextInput, View } from 'react-native';
import { styles } from './styles';
import Text from '@components/Text';
import { Placeholders } from '@constants/labels';
import { Color, InputMode, Length } from '@constants/common';
import { onChangeText } from '@utils/authUtils';

const RenderRateYourSelf = (label: string, value: string | undefined, setvalue: { (value: React.SetStateAction<undefined>): void; (value: React.SetStateAction<undefined>): void; (value: React.SetStateAction<undefined>): void; }) => {
  return (
    <View style={styles.rateYourSelfContainer}>
      <Text content={label} style={[styles.rateYourSelfHeader, styles.marginVertical12]} />
      <TextInput
        value={value}
        onChangeText={(value) => onChangeText(value, setvalue)}
        placeholder={Placeholders.RATINGS}
        inputMode={InputMode.decimal}
        maxLength={Length.length5}
        placeholderTextColor={Color.dimGray}
        style = {styles.ratingsView}
      />
    </View>
  );
};

export default RenderRateYourSelf;
