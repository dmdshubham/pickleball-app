import NoCourtIcon from '@assets/images/court/noCourt';
import Text from '@components/Text';
import { Fonts, FontSizes, FontWeight } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { rf } from '@utils/commonUtils';
import { View } from 'react-native';
import { createStyles } from '../Players/styles';
import NoInviteIcon from '@assets/images/noInviteIcon';

const EmptyListComponent = ({ text }: { text: string }) => {
  const { theme } = useTheme();
  const friendListStyles = createStyles(theme);

  return (
    <View style={friendListStyles.listEmptyContainer}>
      <NoInviteIcon />
      <Text
        fontFamily={Fonts.workSansMedium}
        fontSize={rf(FontSizes.fontMedium1)}
        content={text}
        fontWeight={FontWeight.normal}
        style={friendListStyles.centerText}
      />
    </View>
  );
};

export default EmptyListComponent;
