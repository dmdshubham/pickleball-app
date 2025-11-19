import React from 'react';
import {
  View,
  TouchableOpacity,
  ImageBackground,
  Image,
  ImageSourcePropType,
} from 'react-native';
import Text from '@components/Text';
import { Color, CountInt, Height, ResizeMode, Spacing, Timeout, Width } from '@constants/common';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './styles';
import { isGuestUser } from '@utils/authRoles';
import { ShowGlobalSignUpModal } from '@utils/SignupPopupProvider';
import { navigate } from '@utils/navUtils';
import {
  EXPLORE_FEED,
  GAME_FEED,
  SCRAMBLE_BASIC_INFO,
} from '@constants/screens';
import PluCircleIcon from '@assets/images/plusCircleIcon';
import { PlusWhiteCircle } from '@assets/images';
import { Labels } from '@constants/labels';
import globalStyles from '@styles/globalStyles';

interface CreateNewGameViewProps {
  title?: string;
  subtitle?: string;
  isMainView?: boolean;
  icon?: React.ElementType | ImageSourcePropType;
  backgroundImage?: ImageSourcePropType;
  connectWithFriends?: boolean;
}

const CreateNewGameView = ({
  title = '',
  subtitle = '',
  isMainView = false,
  icon,
  backgroundImage,
  connectWithFriends = false,
}: CreateNewGameViewProps) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const isGuestLogin = isGuestUser();

  const createNewGame = () => {
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    navigate(SCRAMBLE_BASIC_INFO, {
      isEdit: false,
      gameFormatId: '',
      routeFrom: '',
      bracket_format_id: CountInt.count4,
    });
  };

  const connectFriends = () => {
    if (isGuestLogin) {
      ShowGlobalSignUpModal();
      return;
    }
    navigate(GAME_FEED);
    setTimeout(() => {
      navigate(EXPLORE_FEED, {
        tabName: Labels.exploreScreen.FindNewFriends,
      });
    }, Timeout.timeout0);
  };

  const renderIcon = () => {
    if (!icon) return null;

    if (typeof icon === 'function') {
      const IconComponent = icon as React.ElementType;
      return <IconComponent />;
    }

    return (
      <Image source={icon as ImageSourcePropType} style={styles.imageIcon} />
    );
  };

  if (isMainView) {
    return (
      <TouchableOpacity
        onPress={connectWithFriends? connectFriends : createNewGame}
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.textInActive,
            marginTop: Spacing.medium4,
          },
        ]}>
        {renderIcon()}
        <View style={[styles.textContainer, connectWithFriends && { marginLeft: Spacing.small4 }]}>
          <Text
            content={title}
            style={[styles.title, { color: theme.colors.textActive }]}
          />
          <Text
            content={subtitle}
            style={[styles.subtitle, { color: theme.colors.subTitle }]}
          />
        </View>
        <View style={styles.iconContainer}>
          <PluCircleIcon
            height={Height.height28}
            width={Width.width28}
            color={Color.purpleLogo}
          />
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={createNewGame}>
      <ImageBackground
        source={backgroundImage}
        resizeMode={ResizeMode.contain}
        imageStyle={styles.imageBackground}
        style={styles.container}>
        <View style={styles.contentRow}>
          <View style={globalStyles.flex1}>
            <Text style={styles.title} content={title || 'Create a game'} />
            <Text style={styles.subtitle} content={subtitle} />
          </View>
          <PlusWhiteCircle />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default CreateNewGameView;
