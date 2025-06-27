import {
  ButtonRole,
  Color,
  Fonts,
  FontSizes,
  Percentages,
} from '@constants/common';
import { styles } from './styles';
import { View } from 'react-native';
import Text from '@components/Text';
import { ReactNode } from 'react';
import { NoScheduledGame, PlusWhite } from '@assets/images';
import { commonStyles } from '@styles/globalStyles';
import { useTheme } from '@styles/theme/ThemeProvider';
import Button from '@components/Button';

const NoGameComponent = ({
  noDataText,
  noDataIcon,
}: {
  noDataText: string;
  noDataIcon?: ReactNode;
}) => {
  const { theme } = useTheme();
  const globalStyles = commonStyles(theme);

  const createNewGame = () => {
    
  }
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
    </View>
  );
};

export default NoGameComponent;
