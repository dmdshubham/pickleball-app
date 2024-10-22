import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';

interface SignupEmailHeaderProps {
  openPickleball: () => void;
}
const SignupEmailHeader = ({ openPickleball }: SignupEmailHeaderProps) => {
  const pickleballUrl = 'Pickleball.com';
  const { t } = useTranslation();
  return (
    <View>
      <Text
        style={globalStyles.primaryText}
        content={'Labels.authentication.Get_Started'}
      />
      <TextWrapper>
        <Text
          content={t('Labels.authentication.Signup_Email_Note')}
          links={[
            {
              text: pickleballUrl,
              onPress: openPickleball,
              style: { color: Color.arcticLime },
            },
          ]}
          style={globalStyles.subHeading}
        />
      </TextWrapper>
    </View>
  );
};
export default SignupEmailHeader;
