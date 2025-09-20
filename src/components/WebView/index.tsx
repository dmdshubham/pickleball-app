import React from 'react';
import { WebView } from 'react-native-webview';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { useDispatch } from 'react-redux';
import { setDuprData } from '@redux/reducers/duprSlice';
import { Links } from '@constants/links';
import usePostRatings from '@redux/hooks/usePostRatings';
import { Labels } from '@constants/labels';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { Durations } from '@constants/common';
import Config from 'react-native-config';

interface CommonWebviewProps {
  navigateToDuprSuccess?: () => void;
  url?: string;
}

const CommonWebView = ({ navigateToDuprSuccess, url }: CommonWebviewProps) => {
  const dispatch = useDispatch();
  const { sendRatings } = usePostRatings();
  const { getUserRatings } = useGetUserRatings();

  const NO_RATING = 'NR';

  const DUPR_URL = `${Links.Dupr_Web_Login}/${Config.DUPR_CLIENT_KEY}`;
  // Handler for receiving messages from WebView
  const onMessage = async event => {
    const { data } = event.nativeEvent;
    try {
      const parsedData = JSON.parse(data);
      await postRatings(parsedData);
      navigateToDuprSuccess ? navigateToDuprSuccess() : null;
      dispatch(setDuprData(parsedData));
      setTimeout(async () => {
        await getUserRatings();
      }, Durations.Low);
    } catch (error) {
      console.error(error);
    }
  };

  const postRatings = (parsedData: object) => {
    const ratingData = {
      dupr_id: parsedData?.duprId,
      id: parsedData?.id,
      refresh_token: parsedData?.refreshToken,
      user_token: parsedData?.userToken,
      default_rating: Labels.ratings.Singles,
      doubles:
        parsedData?.stats?.doubles === NO_RATING
          ? 0
          : parsedData?.stats?.doubles,
      doubles_provisional: parsedData?.stats?.doublesProvisional,
      doubles_verified:
        parsedData?.stats?.doublesVerified === NO_RATING
          ? 0
          : parsedData?.stats?.doublesVerified,
      singles:
        parsedData?.stats?.singles === NO_RATING
          ? 0
          : parsedData?.stats?.singles,
      singles_provisional: parsedData?.stats?.singlesProvisional,
      singles_verified:
        parsedData?.stats?.singlesVerified === NO_RATING
          ? 0
          : userRatings?.stats?.singlesVerified,
    };
    sendRatings(ratingData);
  };

  return (
    <WebView
      source={{ uri: url ? url : DUPR_URL }}
      startInLoadingState={true}
      renderLoading={() => <ActivityIndicatorComponent visible={true} />}
      javaScriptEnabled={true}
      onMessage={onMessage} // this will listen for messages from WebView
      injectedJavaScript={`
        setTimeout(() => {
           window.addEventListener('message', (event) => {
             if (event.origin?.includes("https://dashboard.dupr.com")) {
               window.ReactNativeWebView.postMessage(JSON.stringify(event.data));
             }
           });
        }, 1000);
     `}
    />
  );
};

export default CommonWebView;
