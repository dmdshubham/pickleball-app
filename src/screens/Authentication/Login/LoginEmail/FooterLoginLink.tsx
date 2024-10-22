import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';

interface LoginFooterLinkProps {
  openPickleball: () => void;
  openSignUpScreen: () => void;
}

const LoginFooterLink = ({
  openPickleball,
  openSignUpScreen,
}: LoginFooterLinkProps) => {
  return (
    <View>
      <TextWrapper style={styles.footer}>
        <Text
          content={'Labels.authentication.Dont_Have_Account'}
          style={globalStyles.secondaryText}
          links={[
            {
              text: Labels.common.Pickleball_Url,
              onPress: openPickleball,
              style: { color: Color.arcticLime },
            },
            {
              text: Labels.common.Sign_Up,
              onPress: openSignUpScreen,
              style: { color: Color.arcticLime },
            },
          ]}
        />
      </TextWrapper>
    </View>
  );
};
export default LoginFooterLink;
