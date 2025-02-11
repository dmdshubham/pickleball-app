import Text from '@components/Text';
import { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

interface SignupEmailHeaderProps {
  openPickleball: () => void;
}
const SignupEmailHeader = ({ openPickleball }: SignupEmailHeaderProps) => {
  const pickleballUrl = 'Pickleball.com';
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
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
              style: { color: theme.colors.linkColor },
            },
          ]}
          style={globalStyles.subHeading}
        />
      </TextWrapper>
    </View>
  );
};
export default SignupEmailHeader;
