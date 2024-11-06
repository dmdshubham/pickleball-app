import React, { useState, useRef } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { FontSizes, Fonts } from '@constants/common';
import Video, { VideoRef } from 'react-native-video';
import Text from '@components/Text';
import { NewsVideoPros } from './types';
import { getAssetsFullUrl } from '@utils/commonUtils';

const NewsVideoView = ({item}: NewsVideoPros) => {
  const videoRef = useRef<VideoRef>(null);
  const [paused, setPaused] = useState(true);

  return (
    <View style={styles.container}>
      <Video
        source={{uri: getAssetsFullUrl(item.videoUrl)}}
        ref={videoRef} // Store reference
        paused={paused}
        style={styles.backgroundVideo}
        controls={true}
      />
      <View style={styles.textView}>
        <Text
          content={item.title}
          fontFamily={Fonts.workSansRegular}
          fontSize={FontSizes.fontMedium3}
          numberOfLines={1}
        />
      </View>
    </View>
  );
};
export default NewsVideoView;
