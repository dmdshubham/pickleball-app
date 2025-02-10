import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';
import { useTheme } from '@styles/theme/ThemeProvider';

const SignupPasswordHeader = ({ changePassword }) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  return (
    <View>
      <Text
        style={[globalStyles.primaryText]}
        content={
          changePassword
            ? 'Labels.resetPassword.New_Password_Header'
            : 'Labels.authentication.Secure_Account'
        }
      />
      <View style={styles.headerStyle}>
        {!changePassword ? (
          <Text
            style={globalStyles.secondaryText}
            content={'Labels.authentication.Password_Note'}
          />
        ) : null}
      </View>
    </View>
  );
};
export default SignupPasswordHeader;
