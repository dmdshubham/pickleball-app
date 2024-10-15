import React from 'react';
import { View } from 'react-native';
import { AddInfoProps } from './types';
import Input from '@components/TextInput';
import { Labels, Placeholders } from '@constants/labels';
import globalStyles from '@styles/globalStyles';
import Text from '@components/Text';
import { Color, YourHandle } from '@constants/common';
import { Links } from '@constants/links';
import { openPGAppHandle } from '@apis/Utils/utils';
import KeyboardAvoidView from '@components/KeyboardAvoidingView';

const AddInfo = (props: AddInfoProps) => {
  const {
    nameVal,
    surNameVal,
    nicknameVal,
    setName,
    setSurname,
    setNickname,
    nickNameError,
  } = props;

  return (
    <KeyboardAvoidView>
      <View>
        <Input
          value={nameVal}
          onChangeText={value => setName(value)}
          placeholder={'Placeholders.ENTER_FIRST_NAME'}
          label={'Labels.onboarding.Name'}
        />
        <Input
          value={surNameVal}
          onChangeText={value => setSurname(value)}
          placeholder={'Placeholders.ENTER_LAST_NAME'}
          label={'Labels.onboarding.Surname'}
        />
        <Input
          value={nicknameVal}
          subLabel={'Labels.onboarding.This_Will_Be_Your_PickleballGo_Handle'}
          onChangeText={value => setNickname(value)}
          placeholder={'Placeholders.ENTER_HANDLE'}
          label={'Labels.onboarding.Nick_Name'}
          error={nickNameError}
          hasLink={true}
        />
        <Text
          style={globalStyles.secondaryText}
          content={Links.PBGO_App}
          links={[
            {
              text: YourHandle,
              onPress: openPGAppHandle,
              style: { color: Color.aquaMarine1 },
            },
          ]}
        />
      </View>
    </KeyboardAvoidView>
  );
};
export default AddInfo;
