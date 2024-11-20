import Text from '@components/Text';
import { Color, FontSizes, FontWeight } from '@constants/common';
import * as React from 'react';
import { StyleSheet } from 'react-native';

function DuprButton() {
  return <Text content="DUPR" style={styles.duprTextStyle} />;
}

export default DuprButton;

const styles = StyleSheet.create({
  duprTextStyle: {
    color: Color.black,
    fontSize: FontSizes.fontSize10,
    fontWeight: FontWeight.bold,
  },
});
