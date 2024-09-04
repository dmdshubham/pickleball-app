import React from 'react';
import { Image, View } from 'react-native';
import ImageBackground from '../../../../components/ImageBackground';
import Button from '../../../../components/Button';
import globalStyles from '../../../../styles/globalStyles';
import Text from '../../../../components/Text';
import { useNavigation } from '@react-navigation/native';
import {
  ButtonRole,
  Color,
  FontSizes,
  Fonts,
  Keys,
  Percentages,
} from '../../../../constants/common';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../../types/navigationTypes';
import {
  LOGIN_IN,
  SIGNUP_EMAIL,
  BOTTOM_TAB,
  PERSONAL_INFO,
} from '../../../../constants/screens';
import TextWrapper from '../../../../components/TextWrapper';
import { Buttons, Labels } from '../../../../constants/labels';
import {
  openPickleballWebsite,
  retrieveData,
} from '../../../../utils/authUtils';
import {
  BG_LOGIN,
  PICKLEBALL_GO,
  PICKLEBALL_ICON,
  PICKLEBALL_LOGO,
} from '../../../../assets/images';
import { styles } from './styles';
import { navigate } from '@utils/navUtils';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const LoginWelcome = () => {
  const navigation = useNavigation<NavigationProp>();
  const [isToken, setToken] = React.useState(false);

  React.useEffect(async () => {
    const token = await retrieveData(Keys.TOKEN);
    setToken(token);
  }, []);
  if (isToken) {
    navigate(PERSONAL_INFO);
  }
  const signUp = () => {
    navigation.navigate(SIGNUP_EMAIL);
  };
  const login = () => {
    navigation.navigate(LOGIN_IN);
  };
  const explorePickleball = () => {
    navigation.navigate(BOTTOM_TAB);
  };
  const openPickleball = () => openPickleballWebsite();
  if (isToken) {
    navigate(PERSONAL_INFO);
  }
  return (
    <ImageBackground image={BG_LOGIN}>
      <View style={styles.container}>
        <Image source={PICKLEBALL_LOGO} style={styles.alignSelf} />
        <Text
          style={globalStyles.primaryText}
          content={Labels.authentication.Welcome_to}
        />
        <Image source={PICKLEBALL_GO} style={styles.pickleballGo} />
        <TextWrapper>
          <Text
            content={Labels.authentication.Welcome_Note}
            fontFamily={Fonts.sfProRegular}
            fontSize={FontSizes.fontMedium1}
            color={Color.white}
          />
        </TextWrapper>
        <View style={styles.btnLogin}>
          <Button
            image={PICKLEBALL_ICON}
            onPress={login}
            width={Percentages.percent45}
            title={Buttons.LOGIN}
            role={ButtonRole.transparentContainerYellow}
            color={Color.white}
          />
          <TextWrapper style={styles.spacing16} />
          <Button
            onPress={signUp}
            width={Percentages.percent45}
            color={Color.chineseBlack}
            title={Buttons.SIGN_UP}
            role={ButtonRole.primary}
          />
        </View>
        <TextWrapper style={styles.spacingBtns} />
        <Button
          onPress={() => explorePickleball()}
          width={Percentages.percent95}
          title={Buttons.EXPLORE_PICKLEBALL_GO}
          role={ButtonRole.transparentContainerActive}
          color={Color.white}
        />
        <TextWrapper style={styles.footer}>
          <Text
            content={Labels.authentication.Welcome_Footer}
            style={styles.footerText}
            links={[
              {
                text: Labels.common.Pickleball_Url,
                onPress: openPickleball,
                style: styles.hightlightedText,
              },
            ]}
          />
        </TextWrapper>
      </View>
    </ImageBackground>
  );
};

export default LoginWelcome;
