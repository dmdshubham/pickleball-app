import { Labels } from '@constants/labels';
import { View } from 'react-native';
import { styles } from './styles';
import Input from '@components/TextInput';
import Text from '@components/Text';
import { Color, InputMode, Length } from '@constants/common';
import { onChangeText } from '@utils/authUtils';

interface RenderCardProps {
  heading: string;
  value: string;
  onTextChange: (text: string) => void;
  placeholder: string;
  isRating: boolean;
}
const RenderCard = ({
  heading,
  value,
  onTextChange,
  placeholder,
  isRating,
}: RenderCardProps) => {
  return (
    <View>
      <Text content={heading} style={styles.headingTxt} />
      <Input
        value={value}
        onChangeText={text =>
          isRating ? onChangeText(text, onTextChange) : onTextChange(text)
        }
        placeholder={placeholder}
        placeholderTextColor={Color.dimGray}
        style={styles.inputView}
        inputMode={InputMode.decimal}
        maxLength={Length.length5}
      />
    </View>
  );
};

export default RenderCard;
