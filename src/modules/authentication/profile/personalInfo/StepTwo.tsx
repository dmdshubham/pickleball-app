import React, { useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Text from '../../../../components/Text';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import Input from '../../../../components/TextInput';
import { Alignment, ButtonRole, Color, FlexDirection, Spacing, percent45, percent90 } from '../../../../constants/common';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { width } from '@fortawesome/pro-light-svg-icons/fa0';
import Footer from '../../../../components/Footer';
import Button from '../../../../components/Button';

const StepTwo = () => {
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');
  const openPGAppHandle = () => {
    //will handle in upcoming PR
  };
  const PBGO_App = 'pbgo.app/yourhandle'; //Temporary url
  const YourHandle = 'yourhandle'; // Temporary handle


  return (
    <SafeAreaView style={styles.container}>
      <TextWrapper style={styles.width90}>
        <Text style={globalStyles.primaryText} content={Labels.Tell_Us_About_Yourself}/>
      </TextWrapper>
      <Text style={globalStyles.subHeading} content={Labels.Step_Two_Subheading} />
      <View style={{justifyContent: 'center', alignItems: 'center', marginTop: 49, alignSelf: 'center', height: 216, width: 216, borderRadius: 108, backgroundColor: 'white'}}>
        <Image source={require('../../../../assets/images/pickleballLogo.png')}/>
      </View>
      <View style={{ position: 'absolute', top: 445, right: 115,  justifyContent: 'center', alignItems: 'center', backgroundColor: Color.arcticLime, width: 40, height: 40, borderRadius: 20}}>
        <Image source={require('../../../../assets/images/penEdit.png')}/>
      </View>
      
    </SafeAreaView>
  );
};
export default StepTwo;

const styles = StyleSheet.create({
  container: {
    flexGrow: Spacing.xSmall1,
    padding: Spacing.large3,
    backgroundColor: Color.black,
  },
  footer: {
    marginTop: Spacing.large3,
    alignItems: Alignment.center
  },
  spaceStyle: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xxSmall
  },
  btnLogin: {
    position: 'absolute',
    bottom: Spacing.large4,
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    alignSelf: 'center'
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  spacingBtns: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xxSmall
  },
  width90: {
    width: percent90,
    marginBottom: Spacing.small4
  }
});
