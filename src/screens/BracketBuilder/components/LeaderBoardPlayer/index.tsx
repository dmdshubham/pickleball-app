import { Image, View } from 'react-native';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  Opacity,
  ResizeMode,
  Spacing,
} from '@constants/common';
import { leaderBoardStyles } from '@screens/BracketBuilder/styles';
import { LeaderBoardPlayerTypes } from '@screens/BracketBuilder/types';
import { formatPlayerName } from '@utils/commonUtils';
import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import TouchableOpacity from '@components/Touchable';

export const LeaderBoardPlayer = ({
  style,
  isDoubles = false,
  serialNumber,
  playerName1,
  playerName2,
  playerProfile1,
  playerProfile2,
  partnerProfile,
  partnerName,
  hideProfile,
  onClickPlayerOne,
  onClickPlayerTwo,
}: LeaderBoardPlayerTypes) => {  
  return (
    <View style={style}>
      <Text
        content={serialNumber}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        style={leaderBoardStyles.numberCountText}
      />
      <View>
        <TouchableOpacity
          onPress={onClickPlayerOne}
          activeOpacity={Opacity.opacity7}>
          <View style={leaderBoardStyles.playerImageNameContainer}>
            <Image
              resizeMode={ResizeMode.contain}
              style={[
                leaderBoardStyles.profileStyle,
                isDoubles && leaderBoardStyles.playerDoublesProfileImage,
              ]}
              source={
                playerProfile1 ? { uri: playerProfile1 } : CHAT_USER_DEFAULT_PIC
              }
            />
            <View style={leaderBoardStyles.nameWrapperWidth}>
              <Text
                style={leaderBoardStyles.playerNameTextStyle}
                content={formatPlayerName(playerName1, isDoubles)}
                numberOfLines={isDoubles ? CountInt.count1 : CountInt.count2}
                fontSize={FontSizes.fontSmall2}
                fontFamily={Fonts.workSansMedium}
                lineHeight={Spacing.medium4}
              />
            </View>
          </View>
        </TouchableOpacity>

        {isDoubles && playerName2 && (
          <TouchableOpacity
            onPress={onClickPlayerTwo}
            activeOpacity={Opacity.opacity7}>
            <View style={leaderBoardStyles.partnerImageNameContainer}>
              <Image
                resizeMode={ResizeMode.contain}
                style={leaderBoardStyles.partnerProfileImageStyle}
                source={
                  playerProfile2
                    ? { uri: playerProfile2 }
                    : CHAT_USER_DEFAULT_PIC
                }
              />
              <Text
                style={leaderBoardStyles.playerNameTextStyle}
                content={formatPlayerName(playerName2, isDoubles)}
                numberOfLines={CountInt.count1}
                fontSize={FontSizes.fontSmall2}
                fontFamily={Fonts.workSansMedium}
                lineHeight={Spacing.large2}
              />
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
