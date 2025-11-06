import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PickleballUser from '../components/PickleballUser';
import { View } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './style';
import { getFullName, getUserAddress } from '@utils/commonUtils';

const RenderPlayers = ({ item }: { item: any }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const profileUrl = item?.profile_image
    ? {
        uri: item?.profile_image,
      }
    : CHAT_USER_DEFAULT_PIC;
  return (
    <View style={styles.groupUserContainer}>
      <PickleballUser
        profileUrl={profileUrl}
        name={getFullName(item)}
        phone={item.phone || item.phone_last_4}
        phoneLast4={item?.phone_last_4}
        address={getUserAddress(item)}
        ratingDoubles={item.rating_doubles?.toString()}
        ratingSingles={item.rating_singles?.toString()}
        ratingSkinnySingles={item.rating_skinny_singles?.toString()}
        checked={false}
        onToggle={() => {}}
        isManageInvites={false}
        isShowCheck={false}
        {...item}
      />
    </View>
  );
};

export default RenderPlayers;
