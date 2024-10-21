import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { Labels } from '@constants/labels';
import { styles } from './styles';

const NewPasswordHeader = () => {
  return (
    <View>
      <Text
        style={[globalStyles.primaryText]}
        content={'Labels.resetPassword.New_Password_Header'}
      />
      <View style={styles.headerStyle} />
    </View>
  );
};
export default NewPasswordHeader;
