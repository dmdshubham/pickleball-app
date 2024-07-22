import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Text from '@components/Text';
import { ArrowLeft } from '@assets/images';
import globalStyles from '@styles/globalStyles';
import { Alignment, Color, FlexDirection, Spacing } from '@constants/common';

interface props {
  title: string;
  rightText?: string;
  goBack: () => void;
}

const Header = ({title, rightText = '', goBack}: props ) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goBack}>
        <ArrowLeft style={globalStyles.marginRight12} />
      </TouchableOpacity>
      <Text content={title} style={[globalStyles.header2, styles.flex1]} />
      <Text content={rightText} style={[globalStyles.header2, styles.headerTxt]} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: FlexDirection.row,
    backgroundColor: Color.greyDark,
    alignItems: Alignment.center,
    paddingHorizontal: Spacing.medium2
  },
  headerTxt: {
    color: Color.arcticLime,
  },
  flex1: {
    flex: 1
  }
});

