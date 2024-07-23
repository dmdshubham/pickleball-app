import React, { useState, useRef } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { DUMMY_VIDEO } from '@assets/images';
import { FontSizes, FontWeight, Fonts, } from '@constants/common';
import Video, { VideoRef } from 'react-native-video';
import Text from '@components/Text';

const NewsVideoView = () => {

    const videoRef = useRef<VideoRef>(null);
    const [paused, setPaused] = useState(true);

    return (
        <View style={styles.container}>
            <Video
                // Can be a URL or a local file.
                source={DUMMY_VIDEO}
                // Store reference  
                ref={videoRef}
                paused={paused}
                style={styles.backgroundVideo}
                controls={true}
            />
            <View style={styles.textView}>
                <Text
                    content={'Major League Pickleball Atlanta'}
                    fontFamily={Fonts.workSansRegular}
                    fontSize={FontSizes.fontMedium3}
                />
            </View>
        </View>
    );
};
export default NewsVideoView;