import { View, ViewStyle } from 'react-native';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';
import CheckMarkButton from '@components/Button/CheckMarkButton';

interface RenderRangeProps {
  label: string;
  range: string;
  note: string;
  onSelect: (label: string, range: string) => void;
  isSelect: boolean;
  style?: ViewStyle;
}

const RenderRange = ({
  label,
  range,
  note,
  onSelect,
  isSelect,
  style,
}: RenderRangeProps) => {
  return (
    <View style={globalStyles.marginBottom16}>
      <CheckMarkButton
        style={style}
        isSelect={isSelect}
        buttonName={label}
        ratingRange={range}
        onSelect={() => onSelect(label, range)}
      />
      {isSelect ? (
        <View style={styles.flexStyle}>
          {note ? <Text content=".  " /> : null}
          <Text
            content={note}
            style={[globalStyles.secondaryText, styles.marginTop6]}
          />
        </View>
      ) : null}
    </View>
  );
};

export default RenderRange;
