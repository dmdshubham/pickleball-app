import React from 'react';
import { View } from 'react-native';
import { AddInfoProps } from './types';
import Input from '@components/TextInput';
import { Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { Color } from '@constants/common';

const AddInfo = (props: AddInfoProps) => {
  const {
    nameVal,
    surNameVal,
    nicknameVal,
    setName,
    setSurname,
    setNickname
  } = props;

  const openPGAppHandle = () => {
    //will handle in upcoming PR
  };
  const PBGO_App = 'pbgo.app/yourhandle'; //Temporary url
  const YourHandle = 'yourhandle'; // Temporary handle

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
        onChangeText={(value) =>  setSurname(value)}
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
export default AddInfo;
