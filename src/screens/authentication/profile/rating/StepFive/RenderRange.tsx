import { useState } from 'react';
import { View } from 'react-native';
import CheckMarkButton from '@components/Button/CheckMarkButton';
import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import { styles } from './styles';

const RenderRange = (label: string, range: string, note: string, onSelect, isSelect: boolean) => {
  return (
    <View style={globalStyles.marginBottom16}>
      <CheckMarkButton isSelect={isSelect} buttonName={label} ratingRange={range} onSelect={() => onSelect(label)}/>
      { isSelect ? <View style={styles.flexStyle}>
        <Text content=".  "/>
        <Text content={note} style={[globalStyles.secondaryText, styles.marginTop6]}/>
      </View> : null}
    </View>
  );
};

export default RenderRange;
