import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { ArrowLeft } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { Alignment, Color, FlexDirection } from '@constants/common';

const Header = ({title, rightText, goBack}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goBack}>
        <ArrowLeft style={globalStyles.marginRight12} />
      </TouchableOpacity>
      <Text content={title} style={[globalStyles.header2, {flex: 1}]} />
      <Text content={rightText} style={[globalStyles.header2, {color: Color.arcticLime, }]} />
    </View>
  )
}

export default Header;

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    alignItems: Alignment.center,
    paddingHorizontal: 12 
  },
});

