import React, { useEffect } from 'react';
import { Image, View } from 'react-native';
import ImageBackground from '../../../components/ImageBackground';
import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Height,
} from '../../../constants/common';
import Text from '@components/Text';
import { styles } from './styles';
import { BG_SAVED_GAMES } from '@assets/images';
import InviteLink from '@components/InviteLink';
import { GameInviteLink } from '../../../data/DummyDataList';
import Button from '@components/Button';
import globalStyles from '@styles/globalStyles';
import { useSelector } from 'react-redux';
import { navigate } from '@utils/navUtils';
import { HOME_FEED, PADDLE_PASSPORT } from '@constants/screens';
import { useUserStatus } from '@redux/hooks/useUserStatus';
import { useTranslation } from 'react-i18next';

const PaddleUnlocked = () => {
  const { t } = useTranslation();
  const { paddles } = useSelector(
    state => state?.reducer?.userStatus?.paddleData,
  );
  const { clearUnlockedPaddle } = useUserStatus();
  const paddleIconLink = paddles[0]?.image ?? '';
  const openPaddlePassport = () => {
    navigate(PADDLE_PASSPORT);
  };
  const handleContinue = () => {
    navigate(HOME_FEED);
  };

  useEffect(() => {
    return () => {
      clearUnlockedPaddle();
    };
  }, []);

  return (
    <ImageBackground image={BG_SAVED_GAMES}>
      <View style={styles.modelContainer}>
        <View style={styles.subContainer}>
          <Text
            content={'Labels.paddlePassport.NewPaddleUnlocked'}
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontLarge6}
            style={styles.title}
          />
          <View style={styles.imgTextContainer}>
            <Image
              source={{ uri: paddleIconLink }}
              height={Height.height200}
              width={Height.height200}
            />
          </View>
          <Text
            content={t('Labels.paddlePassport.FindPaddle')}
            style={[globalStyles.subHeading, styles.title]}
            links={[
              {
                text: t('Labels.paddlePassport.Passport'),
                onPress: openPaddlePassport,
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </View>
        <View style={styles.linkContainer}>
          <InviteLink
            link={GameInviteLink}
            title={'Labels.paddlePassport.ShareWithFriends'}
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            color={Color.chineseBlack}
            title={'Buttons.CONTINUE'}
            role={ButtonRole.primary}
            onPress={handleContinue}
          />
        </View>
      </View>
    </ImageBackground>
  );
};

export default PaddleUnlocked;
