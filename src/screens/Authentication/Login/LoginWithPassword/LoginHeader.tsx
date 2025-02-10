import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { useTheme } from '@styles/theme/ThemeProvider';

const LoginHeader = () => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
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
