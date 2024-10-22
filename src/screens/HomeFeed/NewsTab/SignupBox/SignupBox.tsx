import React from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { Color, Fonts, FontSizes, Spacing } from '@constants/common';
import Button from '@components/Button';
import { ButtonRole } from '@constants/common';
import Text from '@components/Text';
import { Labels } from '@constants/labels';
import { unAuthUser } from '@redux/reducers/authRoles';
import { LOGIN_WELCOME } from '@constants/screens';
import { replace } from '@utils/navUtils';
import { useDispatch } from 'react-redux';

const SignupBox = () => {
  const dispatch = useDispatch();
  const handleNavigateSignup = () => {
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  };

  return (
    <View style={styles.signupBoxView}>
      <Text
        content={'Labels.homeFeed.Want_to_view_games'}
        fontFamily={Fonts.workSansRegular}
        fontSize={FontSizes.fontMedium3}
        style={styles.textStyle}
      />
      <Button
        onPress={handleNavigateSignup}
        color={Color.chineseBlack}
        height={Spacing.medium1}
        title={'Labels.common.Sign_Up'}
        role={ButtonRole.primary}
      />
    </View>
  );
};

export default SignupBox;
