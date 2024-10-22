import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';

const SignupPasswordHeader = () => {
  return (
    <View>
      <Text
        style={[globalStyles.primaryText]}
        content={'Labels.authentication.Secure_Account'}
      />
      <View style={styles.headerStyle}>
        <Text
          style={globalStyles.secondaryText}
          content={'Labels.authentication.Password_Note'}
        />
      </View>
    </View>
  );
};
export default SignupPasswordHeader;
