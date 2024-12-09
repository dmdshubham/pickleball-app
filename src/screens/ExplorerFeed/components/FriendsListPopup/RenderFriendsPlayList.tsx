import Text from '@components/Text';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import Card from '@components/Card';
import { Pink_heart } from '@assets/images';
import SendButton from '@assets/images/sendButton';
import globalStyles from '@styles/globalStyles';
import { Color } from '@constants/common';
import { useTranslation } from 'react-i18next';
import { RenderFriendsPlayListProps } from './types';

const RenderFriendsPlayList = ({
  item,
  openGameInfo,
  openGameChat,
}: RenderFriendsPlayListProps) => {
  const { t } = useTranslation();

  return (
    <TouchableOpacity onPress={openGameInfo} style={styles.mainView}>
      <Card>
        <View style={styles.cardContainer}>
          <View style={styles.circle}>
            <Image
              source={{
                uri: item.profile_image,
              }}
              style={styles.image}
            />
            {/* <View style={styles.ratingContainer}> // Commenting ratings as per discussion with Jwala. 
              <Text content={item.rating} style={styles.ratingText} />
            </View> */}
          </View>
          <Text
            content={`${item?.name} ${t('Labels.exploreScreen.WantsToPlay')} ${item?.gameType}`}
            style={styles.nameStyle}
            links={[
              {
                text: item?.gameType,
                onPress: () => {},
                style: { color: Color.arcticLime },
              },
            ]}
          />
        </View>
        <View style={[styles.rowView, globalStyles.marginTop16]}>
          <Text content={item?.day} style={styles.timeStyle} />
          <View style={styles.dot} />
          <Text content={item?.time} style={styles.timeStyle} />
        </View>
        <View style={styles.subContainer}>
          <View style={styles.rowView}>
            <Pink_heart />
            <Text
              content={item.favCourt}
              style={[styles.textStyle, globalStyles.secondaryText]}
            />
          </View>
          <TouchableOpacity onPress={openGameChat}>
            <SendButton />
          </TouchableOpacity>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

export default RenderFriendsPlayList;
