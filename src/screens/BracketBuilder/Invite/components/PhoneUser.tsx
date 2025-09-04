import RNCheckBox from '@components/Checkbox';
import Text from '@components/Text';
import React from 'react';
import { Pressable, View } from 'react-native';
import { phoneUserStyles } from './style';
import { PhoneUserProps } from './types';
import TouchableOpacity from '@components/Touchable';
import { useTheme } from '@styles/theme/ThemeProvider';
import { VerticalDotsIcon } from '@assets/images';

const PhoneUser: React.FC<PhoneUserProps> = ({
  name,
  email,
  phone,
  checked,
  disabled = false,
  onToggle,
  isManageInvites = false,
  isShowCheck = true,
  handleThreeDotPress,
  ...props
}) => {
  const { theme } = useTheme();
  return (
    <View style={phoneUserStyles.container}>
      <Pressable onPress={onToggle} style={phoneUserStyles.infoSection}>
        <View style={phoneUserStyles.textSection}>
          <Text content={name} style={phoneUserStyles.nameText} />
          {phone && <Text content={phone} style={phoneUserStyles.emailText} />}
          {!phone && email && (
            <Text content={email} style={phoneUserStyles.emailText} />
          )}
          {isManageInvites && (
            <Text content={'Phone Contact'} style={phoneUserStyles.labelText} />
          )}
        </View>
      </Pressable>
      {isManageInvites && (
        <TouchableOpacity
          onPress={() => handleThreeDotPress(props.uuid)}
          style={phoneUserStyles.moreOptions}>
          <VerticalDotsIcon pathFill={theme.colors.tabIconColor} />
        </TouchableOpacity>
      )}

      {isShowCheck && (
        <View style={phoneUserStyles.checkboxSection}>
          <RNCheckBox
            intialState={checked}
            value={checked}
            callBack={onToggle}
          />
        </View>
      )}
    </View>
  );
};

export default PhoneUser;
