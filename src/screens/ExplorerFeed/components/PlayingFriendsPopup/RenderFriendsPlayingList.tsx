import Text from '@components/Text';
import { Image, View } from 'react-native';
import { styles } from './styles';
import { DummyUserImage } from '../../../../data/DummyDataList';
import Card from '@components/Card';
import { Pink_heart } from '@assets/images';
import SendButton from '@assets/images/sendButton';
import globalStyles from '@styles/globalStyles';
import TextWrapper from '@components/TextWrapper';
import { Color } from '@constants/common';
import { Labels } from '@constants/labels';

const RenderFriendsPlayingList = ({ item }) => {
  return (
    <View style={styles.mainView}>
      <Card>
        <View style={styles.cardContainer}>
          <View style={styles.rowView}>
            <View style={styles.circle}>
              <Image
                source={{
                  uri: DummyUserImage,
                }}
                style={styles.image}
              />
            </View>
            <View>
              <Text
                content={`${item?.name} ${Labels.exploreScreen.IsPlaying}`}
                style={styles.nameStyle}
              />
              <View style={styles.rowView}>
                <Pink_heart />
                <Text
                  content={item.favCourt}
                  style={[styles.textStyle, globalStyles.secondaryText]}
                />
              </View>
            </View>
          </View>
          <SendButton />
        </View>
      </Card>
    </View>
  );
};

export default RenderFriendsPlayingList;
