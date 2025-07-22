/* eslint-disable indent */
import { ArrowRight, CHAT_USER_DEFAULT_PIC } from '@assets/images';
import { Image, Pressable, View, TouchableOpacity } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './style';
import Text from '@components/Text';
import { Fonts, FontSizes } from '@constants/common';
import { RenderGroupsItem } from './type';
import { VerticalDotsIcon } from '@assets/images';

const RenderGroups = ({
  item,
  handlePlayersClick,
  handleThreeDotPress,
}: {
  item: RenderGroupsItem;
  handlePlayersClick: (item: RenderGroupsItem) => void;
  handleThreeDotPress: (id: number | undefined) => void;
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const groupImage = item?.group_image
    ? {
        uri: item?.group_image || '',
      }
    : CHAT_USER_DEFAULT_PIC;
  return (
    <View style={styles.groupContainer}>
      <View style={styles.groupContainerStyle}>
        <View style={styles.groupDescriptionContainer}>
          <View>
            <Image source={groupImage || undefined} style={styles.avatar} />
          </View>

          <Pressable
            onPress={() => {
              handlePlayersClick(item);
            }}>
            <Text
              content={item.group_name}
              fontSize={FontSizes.fontMedium1}
              fontFamily={Fonts.workSansMedium}
              style={styles.groupName}
              numberOfLines={1}
            />
            <View style={styles.groupDescriptionContainer}>
              <Text
                content={`${item?.total_members ? item?.total_members : item?.member_images?.length || 0} players`}
                fontSize={FontSizes.fontSmall4}
                fontFamily={Fonts.interRegular}
                style={styles.groupDescription}
              />
              <ArrowRight fill={theme.colors.primary} />
            </View>
          </Pressable>
        </View>
        <TouchableOpacity
          onPress={() => handleThreeDotPress && handleThreeDotPress(item.id)}
          style={styles.moreOptions}
          disabled={item?.id === undefined}>
          <VerticalDotsIcon pathFill={theme.colors.tabIconColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RenderGroups;
