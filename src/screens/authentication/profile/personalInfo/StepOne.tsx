import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import Text from '../../../../components/Text';
import { Buttons, Labels, Placeholders } from '../../../../constants/labels';
import Input from '../../../../components/TextInput';
import { Alignment, ButtonRole, Color, FlexDirection, Percentages, Position, Spacing, Steps } from '../../../../constants/common';
import globalStyles from '../../../../styles/globalStyles';
import TextWrapper from '../../../../components/TextWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../../../components/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { STEP_TWO } from '../../../../constants/screens';
import CustomProgressBar from '../../../../components/CustomProgressBar';

const StepOne = () => {
  const [nameVal, setName] = useState('');
  const [surNameVal, setSurname] = useState('');
  const [nicknameVal, setNickname] = useState('');
  const navigation = useNavigation<NavigationProp>();

  const openPGAppHandle = () => {
    //will handle in upcoming PR
  };
  const PBGO_App = 'pbgo.app/yourhandle'; //Temporary url
  const YourHandle = 'yourhandle'; // Temporary handle
  const handleNext = () => navigation.navigate(STEP_TWO);

  return (
    <SafeAreaView style={styles.container}>
      <View style={globalStyles.margin50}>
        <CustomProgressBar step={Steps.Step1} totalSteps={Steps.Step8}/>
      </View>
      <TextWrapper style={styles.width90}>
        <Text style={globalStyles.primaryText} content={Labels.Tell_Us_About_Yourself}/>
      </TextWrapper>
      <Input
        value={nameVal}
        onChangeText={(value) => setName(value)}
        placeholder={Placeholders.ENTER_FIRST_NAME}
        label={Labels.Name}
      />
      <Input
        value={surNameVal}
        onChangeText={(value) => setSurname(value)}
        placeholder={Placeholders.ENTER_LAST_NAME}
        label={Labels.Surname}
      />
      <Input
        value={nicknameVal}
        subLabel={Labels.This_Will_Be_Your_PickleballGo_Handle}
        onChangeText={(value) => setNickname(value)}
        placeholder={Placeholders.ENTER_HANDLE}
        label={Labels.Nick_Name}
        belowLink={true}
      />
      <Text style={globalStyles.secondaryText} content={PBGO_App}
        links={[
          {
            text: YourHandle,
            onPress: openPGAppHandle,
            style: { color: Color.aquaMarine1, },
          }
        ]}
      />
      <View style={styles.btnLogin}>
        <Button
          width={Percentages.percent45}
          title={Buttons.CANCEL}
          role={ButtonRole.transparentContainerYellow}
          color={Color.white}/>
        <TextWrapper style={styles.spacing16}/>
        <Button
          width={Percentages.percent45}
          color={Color.chineseBlack}
          title={Buttons.NEXT}
          onPress={handleNext}
          role={ButtonRole.primary}
        />
      </View>
    </SafeAreaView>
  );
};
export default StepOne;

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
    position: Position.absolute,
    bottom: Spacing.large4,
    flexDirection: FlexDirection.row,
    justifyContent: 'space-between',
    alignSelf: Alignment.center
  },
  spacing16: {
    marginRight: Spacing.medium4
  },
  spacingBtns: {
    marginTop: Spacing.medium4,
    marginBottom: Spacing.xxSmall
  },
  width90: {
    width: Percentages.percent90,
  },
});
