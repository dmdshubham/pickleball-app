import RNCheckBox from '@components/Checkbox';
import Text from '@components/Text';
import React from 'react';
import { View } from 'react-native';
import { phoneUserStyles } from './style';
import { PhoneUserProps } from './types';

const PhoneUser: React.FC<PhoneUserProps> = ({
  name,
  email,
  phone,
  checked,
  disabled = false,
  onToggle,
}) => {
  return (
    <View style={phoneUserStyles.container}>
      <View style={phoneUserStyles.infoSection}>
        <View style={phoneUserStyles.textSection}>
          <Text content={name} style={phoneUserStyles.nameText} />
          {phone && <Text content={phone} style={phoneUserStyles.emailText} />}
          {!phone && email && (
            <Text content={email} style={phoneUserStyles.emailText} />
          )}
          <Text content={'Phone Contact'} style={phoneUserStyles.labelText} />
        </View>
      </View>
      <View style={phoneUserStyles.checkboxSection}>
        <RNCheckBox intialState={checked} value={checked} callBack={onToggle} />
      </View>
    </View>
  );
};

export default PhoneUser;
