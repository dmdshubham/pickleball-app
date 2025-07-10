import { ScrollView, View } from 'react-native';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import Header from '@components/Header';
import { goBack, navigate, push } from '@utils/navUtils';
import Text from '@components/Text';
import {
  ButtonRole,
  CountInt,
  Fonts,
  FontSizes,
  Opacity,
  Percentages,
  Spacing,
} from '@constants/common';
import TierInviteCard from '../components/TierInviteCard';
import Button from '@components/Button';
import * as screens from '@constants/screens';
import { t } from 'i18next';

const GameTier = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const handleManageInvites = (tierNumber: string) => {
    push(screens.MANAGE_INVITES, {
      initialTab: screens.INVITE_FRIENDS_TAB,
      heading: t('Labels.brackets.tierNumber', {
        tierNumber: tierNumber,
      }),
    });
  };
  const handleInviteTime = (tierNumber: string) => {
    push(screens.GAME_TIER_EDIT, {
      heading: t('Labels.brackets.tierNumber', {
        tierNumber: tierNumber,
      }),
    });
  };
  const handleContinue = () => {
    push(screens.INVITE_SUCCESS, {});
  };

  return (
    <CommonSafeAreaView style={styles.safeAreaStyles}>
      {/* TODO:  SOME TEXT AND VALUES ARE STATIC AS OF NOW BECAUSE API IS NOT PREPARED WILL CHANGE ONCE WE HAVE THE RESPONSE FROM API*/}
      <Header title="Buttons.BACK" goBack={goBack} />
      <ScrollView>
        <View style={styles.parentContainerStyle}>
          <Text
            fontFamily={Fonts.workSansMedium}
            fontSize={FontSizes.fontMedium3}
            content="Sat, Nov 15"
            style={styles.eventNametext}
          />
          <View style={styles.sendInviteCard}>
            <Text
              content="Send Timed Invites"
              lineHeight={Spacing.large3}
              fontFamily={Fonts.workSansSemiBold}
              fontSize={FontSizes.fontMedium3}
            />
            <Text
              content="Send timed invitations to tiers of people where they have a limited time to accept before the next tier gets an invite"
              lineHeight={Spacing.large2}
              fontFamily={Fonts.interRegular}
              fontSize={FontSizes.fontSmall4}
              style={styles.descriptionInviteCard}
            />
          </View>
          <TierInviteCard
            tierNumber={CountInt.count1.toString()}
            onPressManageInvites={() =>
              handleManageInvites(CountInt.count1.toString())
            }
            onPressInviteTime={() =>
              handleInviteTime(CountInt.count1.toString())
            }
            isMultipleButtons={false}
            secondText="2 Private Groups | 26 Players"
            withIcon={false}
          />
          <TierInviteCard
            tierNumber={CountInt.count2.toString()}
            onPressManageInvites={() =>
              handleManageInvites(CountInt.count2.toString())
            }
            onPressInviteTime={() =>
              handleInviteTime(CountInt.count2.toString())
            }
            firstText="2 hours 30 minutes Prior to Start"
            secondText="1 Private Groups | 26 Players"
          />
          <TierInviteCard
            tierNumber={CountInt.count3.toString()}
            onPressManageInvites={() =>
              handleManageInvites(CountInt.count3.toString())
            }
            onPressInviteTime={() =>
              handleInviteTime(CountInt.count3.toString())
            }
            firstText="1 hours 0 minutes Prior to Start"
            secondText="0 Private Groups | 5 Players"
          />
          <TierInviteCard
            tierNumber={CountInt.count4.toString()}
            onPressManageInvites={() =>
              handleManageInvites(CountInt.count4.toString())
            }
            onPressInviteTime={() =>
              handleInviteTime(CountInt.count4.toString())
            }
            secondText="Edit this list and have a tier ready to use for game invites"
            isMultipleButtons={false}
          />
        </View>
      </ScrollView>
      <View style={styles.bottomButtonsWrapper}>
        <Button
          activeOpacity={Opacity.opacity7}
          width={Percentages.percent48}
          onPress={goBack}
          title="Buttons.CANCEL"
          role={ButtonRole.transparentContainerYellow}
          titleStyle={styles.cancelButtonText}
        />
        <Button
          activeOpacity={Opacity.opacity7}
          width={Percentages.percent48}
          onPress={() => handleContinue()}
          role={ButtonRole.primary}
          title="Buttons.CONTINUE"
          titleStyle={styles.buttonText}
        />
      </View>
    </CommonSafeAreaView>
  );
};

export default GameTier;
