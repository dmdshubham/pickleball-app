import React, { useState } from 'react';
import { View } from 'react-native';
import Text from '../../../../../components/Text';
import { Labels, Placeholders } from '../../../../../constants/labels';
import Input from '../../../../../components/TextInput';
import { Color } from '../../../../../constants/common';
import globalStyles from '../../../../../styles/globalStyles';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { STEP_TWO } from '../../../../../constants/screens';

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
    <View>
      <Input
        value={nameVal}
        onChangeText={(value) => setName(value)}
        placeholder={Placeholders.ENTER_FIRST_NAME}
        label={Labels.onboarding.Name}
      />
      <Input
        value={surNameVal}
        onChangeText={(value) => setSurname(value)}
        placeholder={Placeholders.ENTER_LAST_NAME}
        label={Labels.onboarding.Surname}
      />
      <Input
        value={nicknameVal}
        subLabel={Labels.onboarding.This_Will_Be_Your_PickleballGo_Handle}
        onChangeText={(value) => setNickname(value)}
        placeholder={Placeholders.ENTER_HANDLE}
        label={Labels.onboarding.Nick_Name}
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
      </View>
  );
};
export default StepOne;
