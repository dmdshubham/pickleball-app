import { CHAT_USER_DEFAULT_PIC } from '@assets/images';
import PickleballUser from '../components/PickleballUser';
import { View } from 'react-native';
import { useTheme } from '@styles/theme/ThemeProvider';
import { createStyles } from './style';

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
        name={`${item.first_name} ${item.last_name}`}
        phone={item.phone || item.phone_last_4}
        city={item?.city}
        phoneLast4={item?.phone_last_4}
        state={item?.state}
        country={item?.country}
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
