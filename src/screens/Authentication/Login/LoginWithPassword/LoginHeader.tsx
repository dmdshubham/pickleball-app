import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';

const LoginHeader = () => {
  return (
    <View>
      <Text style={globalStyles.primaryText} content={'Labels.common.Log_In'} />
      <TextWrapper style={styles.contentSpace} />
      <Text
        style={globalStyles.subHeading}
        content={'Labels.authentication.Enter_Password_Note'}
      />
      <TextWrapper style={styles.spaceStyle} />
    </View>
  );
};
export default LoginHeader;
