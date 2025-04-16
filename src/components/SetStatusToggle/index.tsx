import Text from '@components/Text';
import { Color, CountInt, Fonts, FontSizes, PAYWALL_OFFERINGS, Spacing } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import { presentPaywall } from '@utils/presentPaywall';
import { useRevenueCatHook } from '@hooks/useRevenueCatHook';

const SetStatusToggle = ({ setVisibility, visibility }) => {
  const [canAnyoneCanSee, setCanAnyoneCanSee] = useState<boolean>(
    visibility === CountInt.count0,
  );
  const [canMyFriendsCanSee, setCanMyFriendsCanSee] = useState<boolean>(
    visibility === CountInt.count1,
  );

  const { currentOffering } = useRevenueCatHook(); 
  
  useEffect(() => {
    setCanAnyoneCanSee(visibility === CountInt.count0);
    setCanMyFriendsCanSee(visibility === CountInt.count1);
  }, [visibility]);

  const handleSelection = async () => {
    switch (true) {
      case canAnyoneCanSee === true:
         // TODO: just for the testing purpose trigger the paywall
         // time being commenting out and actual functionality will add lateron
        // const success = await presentPaywall(currentOffering, PAYWALL_OFFERINGS.DEFAULT);
        setCanAnyoneCanSee(false);
        setCanMyFriendsCanSee(true);
        break;
      case canAnyoneCanSee === false:
        setCanAnyoneCanSee(true);
        setCanMyFriendsCanSee(false);
        break;
      case canMyFriendsCanSee === true:
        setCanMyFriendsCanSee(false);
        setCanAnyoneCanSee(true);
        break;
      case canMyFriendsCanSee === false:
        setCanMyFriendsCanSee(true);
        setCanAnyoneCanSee(false);
        break;
    }
  };

  useEffect(() => {
    let visible = CountInt.count0;
    if (canMyFriendsCanSee) {
      visible = CountInt.count1;
    } else {
      visible = CountInt.count0;
    }
    setVisibility(visible);
  }, [canAnyoneCanSee, canMyFriendsCanSee]);

  const toggleButton = (toggleSwitch: boolean, onSwitch: () => void) => {
    return (
      <TouchableOpacity
        onPress={onSwitch}
        style={[styles.toggleView, toggleSwitch && styles.toggleEnabledStyle]}>
        <View
          style={[
            styles.toggleCircle,
            toggleSwitch && styles.toggleCircleAlignment,
          ]}
        />
      </TouchableOpacity>
    );
  };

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
        {toggleButton(canAnyoneCanSee, handleSelection)}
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
        {toggleButton(canMyFriendsCanSee, handleSelection)}
      </View>
    </>
  );
};
export default SetStatusToggle;
