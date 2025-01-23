import Text from '@components/Text';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { DummyUserImage } from '../../../../data/DummyDataList';
import Card from '@components/Card';
import { DefaultUserImg, Pink_heart } from '@assets/images';
import SendButton from '@assets/images/sendButton';
import globalStyles from '@styles/globalStyles';
import { Labels } from '@constants/labels';
import { ToastEnumType, Width } from '@constants/common';
import { navigate } from '@utils/navUtils';
import { GROUP_CHANNEL } from '@constants/screens';
import { ShowGlobalToast } from '@utils/toastProvider';

const RenderFriendsPlayingList = ({ item, handleRedirection }) => {
  return (
    <View style={styles.mainView}>
      <Card>
        <View style={styles.cardContainer}>
          <View style={styles.rowView}>
            <View style={styles.circle}>
              {item?.profile_image ? (
                <Image
                  source={{
                    uri: item?.profile_image,
                  }}
                  style={styles.image}
                />
              ) : (
                <View style={styles.userImgView}>
                  <DefaultUserImg />
                </View>
              )}
            </View>
            <View>
              <Text
                content={`${item?.first_name} ${item?.last_name} ${Labels.exploreScreen.IsPlaying}`}
                style={styles.nameStyle}
              />
              <View style={styles.rowView}>
                <Pink_heart />
                <Text
                  content={item?.court_name}
                  style={[styles.textStyle, globalStyles.secondaryText]}
                />
              </View>
            </View>
          </View>
          <TouchableOpacity onPress={() => handleRedirection(item)}>
            <SendButton />
          </TouchableOpacity>
        </View>
      </Card>
    </View>
  );
};

export default RenderFriendsPlayingList;
