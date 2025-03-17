import { Image, View } from 'react-native';
import Text from '@components/Text';
import {
  Color,
  CountInt,
  Fonts,
  FontSizes,
  ResizeMode,
} from '@constants/common';
import { leaderBoardStyles } from '@screens/BracketBuilder/styles';
import { LeaderBoardPlayerTypes } from '@screens/BracketBuilder/types';
import { formatPlayerName } from '@utils/commonUtils';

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
}: LeaderBoardPlayerTypes) => {
  return (
    <View style={style}>
      <Text
        content={serialNumber}
        fontSize={FontSizes.fontSmall2}
        fontFamily={Fonts.sfProRegular}
        color={Color.white}
        style={leaderBoardStyles.numberCountText}
      />
      <View>
        <View style={leaderBoardStyles.playerImageNameContainer}>
          <Image
            resizeMode={ResizeMode.contain}
            style={[
              leaderBoardStyles.profileStyle,
              isDoubles && leaderBoardStyles.playerDoublesProfileImage,
            ]}
            source={{ uri: playerProfile1 }}
          />
          <Text
            style={leaderBoardStyles.playerNameTextStyle}
            content={formatPlayerName(playerName1, isDoubles)}
            numberOfLines={isDoubles ? CountInt.count1 : CountInt.count2}
            fontSize={FontSizes.fontSmall2}
            fontFamily={Fonts.sfProRegular}
            color={Color.white}
          />
        </View>
        {isDoubles && playerName2 && (
          <View style={leaderBoardStyles.partnerImageNameContainer}>
            <Image
              resizeMode={ResizeMode.contain}
              style={leaderBoardStyles.partnerProfileImageStyle}
              source={{ uri: playerProfile2 }}
            />
            <Text
              style={leaderBoardStyles.playerNameTextStyle}
              content={formatPlayerName(playerName2, isDoubles)}
              numberOfLines={CountInt.count1}
              fontSize={FontSizes.fontSmall2}
              fontFamily={Fonts.sfProRegular}
              color={Color.white}
            />
          </View>
        )}
      </View>
    </View>
  );
};
