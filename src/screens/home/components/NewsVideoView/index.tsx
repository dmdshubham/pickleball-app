import React, { useState, useRef } from 'react';
import { View, FlatList, Image, TouchableWithoutFeedback } from 'react-native';
import { styles } from './styles';
import { NEWS_DUMMY_IMG, DUMMY_VIDEO, PlayButton } from '@assets/images';
import Button from '@components/Button';
import { Buttons } from '@constants/labels';
import { Alignment, BorderWidth, Color, DateFormat, FlexDirection, FontSizes, FontWeight, Fonts, IconSize, Spacing } from '@constants/common';
import { DummyData } from '@screens/home/NewsDummyList';
import Video, { VideoRef } from 'react-native-video';
import Text from '@components/Text';

const NewsVideoView = () => {

    const videoRef = useRef<VideoRef>(null);
    const [paused, setPaused] = useState(true);

  const togglePaused = () => setPaused(prev => !prev) 

    return (
        <View style={{
            width: "100%", alignSelf: 'center', padding: 20,
            borderRadius: 16
        }}>
{/* <TouchableWithoutFeedback onPress={togglePaused}> */}
            <Video
                // Can be a URL or a local file.
                source={DUMMY_VIDEO}
                // Store reference  
                ref={videoRef}
                paused={paused}
                // pointerEvents='box-only'
                onEnd={() => { }}

                // Callback when remote video is buffering                                      
                // onBuffer={onBuffer}
                // Callback when video cannot be loaded              
                // onError={onError}
                style={styles.backgroundVideo}
                controls={true}
            />
            
              
            {/* </TouchableWithoutFeedback> */}


            <View style={{
                backgroundColor: '#592AD8', width: '100%', alignSelf: 'center', height: 70, padding: 20,
                borderBottomEndRadius: 16, borderBottomStartRadius: 16
            }}>
                <Text
                    content={'Major League Pickleball Atlanta'}
                    fontFamily={Fonts.workSans}
                    fontSize={FontSizes.fontMedium3}
                    fontWeight={FontWeight.medium}
                // style={styles.textStyle}
                />
            </View>

        </View>
    );
};
export default NewsVideoView;