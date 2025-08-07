import {
  ButtonRole,
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Percentages,
} from '@constants/common';
import { styles } from './styles';
import { View } from 'react-native';
import Text from '@components/Text';
import { ReactNode, useState } from 'react';
import { NoScheduledGame, PlusWhite } from '@assets/images';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import Button from '@components/Button';
import { navigate } from '@utils/navUtils';
import { SCRAMBLE_BASIC_INFO } from '@constants/screens';
import { isGuestUser } from '@utils/authRoles';
import SignUpModal from '@components/SignUpModal';

const NoGameComponent = ({
  noDataText,
  noDataIcon,
}: {
  noDataText: string;
  noDataIcon?: ReactNode;
}) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);
  const isGuestLogin = isGuestUser();
  const [showGuestModal, setShowGuestModal] = useState<boolean>(false);

  const createNewGame = () => {
    if (isGuestLogin) {
      setShowGuestModal(true);
      return;
    }
    navigate(SCRAMBLE_BASIC_INFO, {
      isEdit: false,
      gameFormatId: '',
      routeFrom: '',
      bracket_format_id: CountInt.count4,
    });
  };
  return (
    <View
      style={[globalStyles.cardBorder, globalStyles.cardStyle, styles.noData]}>
      {noDataIcon ? noDataIcon : <NoScheduledGame />}
      <Text
        content={noDataText}
        fontFamily={Fonts.interRegular}
        fontSize={FontSizes.fontSmall4}
        style={styles.noDataText}
      />
      <Button
        onPress={createNewGame}
        sideImageComponent={<PlusWhite />}
        width={Percentages.percent55}
        title={'Buttons.CREATE_GAME'}
        role={ButtonRole.primary}
      />
      {!showGuestModal ? null : (
        <SignUpModal handleClose={() => setShowGuestModal(false)} />
      )}
    </View>
  );
};

export default NoGameComponent;
