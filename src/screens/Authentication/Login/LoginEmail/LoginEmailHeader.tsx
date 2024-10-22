import Text from '@components/Text';
import globalStyles from '@styles/globalStyles';
import React from 'react';
import { View } from 'react-native';
import TextWrapper from '@components/TextWrapper';
import { Labels } from '@constants/labels';
import { Color } from '@constants/common';
import { Links } from '@constants/links';
import { useTranslation } from 'react-i18next';

interface LoginEmailHeaderProps {
  openPickleball: () => void;
}
const LoginEmailHeader = ({ openPickleball }: LoginEmailHeaderProps) => {
  const { t } = useTranslation();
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
              style: [{ color: Color.arcticLime }],
            },
          ]}
          style={globalStyles.subHeading}
        />
      </TextWrapper>
    </View>
  );
};
export default LoginEmailHeader;
