import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { styles } from './styles';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';

interface FooterSignupLinkProps {
  openPickleballWebsite: () => void;
  openSignUpScreen: () => void;
}

const FooterSignupLink = ({
  openPickleballWebsite,
  openSignUpScreen,
}: FooterSignupLinkProps) => {
  return (
    <TextWrapper style={styles.footer}>
      <Text
        content={'Labels.common.Account_Exist'}
        style={globalStyles.secondaryText}
        links={[
          {
            text: Labels.common.Pickleball_Url,
            onPress: openPickleballWebsite,
            style: { color: Color.arcticLime },
          },
          {
            text: Labels.common.Log_In,
            onPress: openSignUpScreen,
            style: { color: Color.arcticLime },
          },
        ]}
      />
    </TextWrapper>
  );
};
export default FooterSignupLink;
