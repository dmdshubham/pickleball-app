import Text from '@components/Text';
import ToggleSwitch from '@components/ToggleSwitch';
import { Color, Fonts, FontSizes, Spacing } from '@constants/common';
import { View } from 'react-native';
import { styles } from './styles';

const SetStatusToggle = () => {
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
        <ToggleSwitch isToggled={true} onChangeToggle={val => {}} />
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
        <ToggleSwitch isToggled={true} onChangeToggle={val => {}} />
      </View>
    </>
  );
};
export default SetStatusToggle;
