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
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { usePaywall } from '@hooks/usePaywall';
import ToggleSwitch from '@components/ToggleSwitch';

const SetStatusToggle = ({ setVisibility, visibility }) => {
  const [canAnyoneCanSee, setCanAnyoneCanSee] = useState<boolean>(
    visibility === CountInt.count0,
  );
  const [canMyFriendsCanSee, setCanMyFriendsCanSee] = useState<boolean>(
    visibility === CountInt.count1,
  );

  const { triggerPaywall } = usePaywall();

  useEffect(() => {
    setCanAnyoneCanSee(visibility === CountInt.count0);
    setCanMyFriendsCanSee(visibility === CountInt.count1);
  }, [visibility]);

  const handleAnyoneCanSeeToggle = () => {
    const newState = !canAnyoneCanSee;
    setCanAnyoneCanSee(newState);
    if (newState) {
      setCanMyFriendsCanSee(false);
    }
  };

  const handleMyFriendsCanSeeToggle = () => {
    if (!canMyFriendsCanSee) {
      setCanMyFriendsCanSee(true);
      setCanAnyoneCanSee(false);
      // triggerPaywall({
      //   offeringKey: PAYWALL_OFFERINGS.SHOW_PUBLIC,
      //   onAlreadySubscribed: () => {
      //     setCanMyFriendsCanSee(true);
      //     setCanAnyoneCanSee(false);
      //   },
      // });
    } else {
      setCanMyFriendsCanSee(false);
      setCanAnyoneCanSee(true);
    }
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
            color: Color.white,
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
            color: Color.white,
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
