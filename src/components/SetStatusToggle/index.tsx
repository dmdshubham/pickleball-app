import Text from '@components/Text';
import { Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { useState } from 'react';

const SetStatusToggle = () => {
  const [canAnyoneCanSee, setCanAnyoneCanSee] = useState<boolean>(true);
  const [canMyFriendsCanSee, setCanMyFriendsCanSee] = useState<boolean>(false);

  const handleSelection = () => {
    switch (true) {
      case canAnyoneCanSee === true:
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
