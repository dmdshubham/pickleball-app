import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  PAYWALL_OFFERINGS,
  Spacing,
} from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { createStyles } from './styles';
import { useEffect, useState } from 'react';
import { usePaywall } from '@hooks/usePaywall';
import ToggleSwitch from '@components/ToggleSwitch';
import { useTheme } from '@styles/theme/ThemeProvider';

const SetStatusToggle = ({ setVisibility, visibility }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [canAnyoneCanSee, setCanAnyoneCanSee] = useState<boolean>(
    visibility === CountInt.count0,
  );
  const [canMyFriendsCanSee, setCanMyFriendsCanSee] = useState<boolean>(
    visibility === CountInt.count1,
  );

  const { triggerPaywall, isSubscribed } = usePaywall();

  useEffect(() => {
    setCanAnyoneCanSee(visibility === CountInt.count0);
    setCanMyFriendsCanSee(visibility === CountInt.count1);
  }, [visibility]);

  const checkSubscrption = async () => {
    // If the user is already subscribed, let them toggle freely.
    if (isSubscribed) {
      setCanAnyoneCanSee(!canAnyoneCanSee);
      setCanMyFriendsCanSee(!canMyFriendsCanSee);
    } else {
      // usr is not subscribed
      if (canAnyoneCanSee) {
        const didSubscribe = await triggerPaywall({
          offeringKey: PAYWALL_OFFERINGS.SHOW_PUBLIC,
          onAlreadySubscribed: () => {
            // triggered if the usr already has a subscription.
            setCanMyFriendsCanSee(true);
            setCanAnyoneCanSee(false);
          },
          onClose: () => {
            // if usr closes the paywall without a purchase,
            setCanMyFriendsCanSee(false);
            setCanAnyoneCanSee(true);
          },
        });
        
        // wen the subscription was made.
        if (didSubscribe) {
          setCanMyFriendsCanSee(true);
          setCanAnyoneCanSee(false);
        }
      } else {
        // case where the usr is not subscribed
        setCanAnyoneCanSee(true);
        setCanMyFriendsCanSee(false);
      }
    }
  };

  const handleAnyoneCanSeeToggle = () => {
    checkSubscrption();
  };
  const handleMyFriendsCanSeeToggle = () => {
    checkSubscrption();
  };

  useEffect(() => {
    const visible = canMyFriendsCanSee ? CountInt.count1 : CountInt.count0;
    setVisibility(visible);
  }, [canAnyoneCanSee, canMyFriendsCanSee]);

  return (
    <>
      <View style={styles.container}>
        <Text
          content={'Labels.setStatus.AnyoneCanSeeThis'}
          style={{
            fontFamily: Fonts.sfProRegular,
            fontSize: FontSizes.fontMedium1,
            color: theme.colors.text,
          }}
        />
        <ToggleSwitch
          isToggled={canAnyoneCanSee}
          onChangeToggle={handleAnyoneCanSeeToggle}
        />
      </View>
      <View style={[styles.container, { marginTop: Spacing.medium2 }]}>
        <Text
          content={'Labels.setStatus.OnlyMyFriendsCanSeeThis'}
          style={{
            fontFamily: Fonts.sfProRegular,
            fontSize: FontSizes.fontMedium1,
            color: theme.colors.text,
          }}
        />
        <ToggleSwitch
          isToggled={canMyFriendsCanSee}
          onChangeToggle={handleMyFriendsCanSeeToggle}
        />
      </View>
    </>
  );
};

export default SetStatusToggle;
