import { styles } from './styles';
import { useGetAdvertise } from '@redux/hooks/useGetAdvertise';
import AdView from '@components/AdView';

const HomeAdBanner = () => {
  const { homeFeedAds } = useGetAdvertise();
  if(!homeFeedAds?.length){
    return null
  }
  const { redirect_url, image_url } = homeFeedAds[0];
  return (
      <AdView
        url={redirect_url}
        imageUrl={image_url}
        imageStyle={styles.adImg}
      />
  );
};

export default HomeAdBanner;
