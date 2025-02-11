import Text from '@components/Text';
import globalStyles, { commonStyles } from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { Links } from '@constants/links';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@styles/theme/ThemeProvider';

interface LoginEmailHeaderProps {
  openPickleball: () => void;
}
const LoginEmailHeader = ({ openPickleball }: LoginEmailHeaderProps) => {
  const { t } = useTranslation();
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  return (
    <View>
      <Text style={globalStyles.primaryText} content={'Labels.common.Log_In'} />
      <TextWrapper>
        <Text
          content={t('Labels.authentication.Log_In_Note')}
          links={[
            {
              text: t('Labels.common.Pickleball_Url'),
              onPress: openPickleball,
              style: [{ color: theme.colors.linkColor }],
            },
          ]}
          style={globalStyles.subHeading}
        />
      </TextWrapper>
    </View>
  );
};
export default LoginEmailHeader;
