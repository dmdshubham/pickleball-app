import { AppState, ScrollView, View } from 'react-native';
import Header from '@components/Header';
import Text from '@components/Text';
import RenderSubscriptionList from './RenderSubscriptionList';
import { FlatList } from 'react-native-gesture-handler';
import RenderPlanList from './RenderPlanList';
import { createStyles } from './styles';
import { PlanList } from '../../../data/DummyDataList';
import { goBack } from '@utils/navUtils';
import CommonSafeAreaView from '@components/CommonSafeareaView';
import { useEffect, useState, useCallback } from 'react';
import {
  getActiveEntitlements,
  getAvailablePackages,
} from '@utils/presentPaywall';
import Purchases from 'react-native-purchases';
import { SubscriptionItem } from './types';
import ActivityIndicatorComponent from '@components/ActivityIndicator';
import { Color, SubscriptionType, Timeout } from '@constants/common';
import { sentryCaptureException } from '@analytics/sentryAnalytics';
import { sentryEvents } from '@analytics/sentryEvents';
import { useTheme } from '@styles/theme/ThemeProvider';
import { commonStyles } from '@styles/globalStyles';
const Subscription = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const globalStyles = commonStyles(theme);
  const [subscriptionList, setSubscriptionList] = useState<SubscriptionItem[]>(
    [],
  );
  const [activeSubscriptionData, setActiveSubscriptionData] =
    useState<SubscriptionItem | null>(null);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [activePackageType, setActivePackageType] = useState<string | null>(
    null,
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [purchaseInProgress, setPurchaseInProgress] = useState<boolean>(false);
  const [subscriptionActive, setSubscriptionActive] = useState(false);

  const fetchSubscriptions = useCallback(async () => {
    try {
      setLoading(true);
      const activeProductIds = await getActiveEntitlements();
      const packages = await getAvailablePackages();

      const activePkg = packages.find(pkg =>
        activeProductIds.includes(pkg.product.identifier),
      );

      let currentActive: SubscriptionItem | null = null;

      if (activePkg) {
        const label =
          activePkg.packageType === SubscriptionType.ANNUAL
            ? SubscriptionType.YEARLY
            : SubscriptionType.MONTHLY_SMALL;

        setActiveProductId(activePkg.product.identifier);
        setActivePackageType(activePkg.packageType);
        currentActive = {
          label: label,
          monthly:
            activePkg.packageType === SubscriptionType.ANNUAL
              ? `${activePkg.product.pricePerMonthString} per month`
              : '',
          totalAmt: activePkg?.product?.priceString,
          isSubscribed: true,
          introPrice:
            activePkg.packageType === SubscriptionType.ANNUAL &&
            activePkg.product.introPrice?.priceString,
        };

        setActiveSubscriptionData(currentActive);
      } else {
        setActiveProductId(null);
        setActivePackageType(null);
        setActiveSubscriptionData(null);
      }

      const mapped = packages
        .filter(pkg => pkg.product.identifier !== activePkg?.product.identifier)
        .map(pkg => {
          const label =
            pkg.packageType === SubscriptionType.ANNUAL
              ? SubscriptionType.YEARLY
              : SubscriptionType.MONTHLY_SMALL;
          const { priceString, introPrice } = pkg.product;

          return {
            label,
            monthly:
              pkg.packageType === SubscriptionType.ANNUAL
                ? `₹ ${((pkg.product.pricePerYear || 0) / 12).toFixed(2)}/month`
                : '',
            totalAmt:
              pkg.packageType === SubscriptionType.ANNUAL
                ? `${priceString}/year`
                : `${priceString}/mo`,
            isSubscribed: false,
            isUpgrade:
              activePkg?.packageType === SubscriptionType.MONTHLY &&
              pkg.packageType === SubscriptionType.ANNUAL,
            introPrice:
              pkg.packageType === SubscriptionType.ANNUAL &&
              introPrice?.priceString,
            packageData: pkg,
          };
        });

      setSubscriptionList(mapped);
    } catch (error) {
      sentryCaptureException(error, sentryEvents.PURCHASE_FAILED);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSubscriptions();

    const listener = async () => {
      await fetchSubscriptions(); // Fetch subscriptions when there is a customer info update
    };

    Purchases.addCustomerInfoUpdateListener(listener);
    return () => {
      Purchases.removeCustomerInfoUpdateListener(listener);
    };
  }, [fetchSubscriptions]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        fetchSubscriptions(); // Re-fetch subscriptions when the app comes to the foreground
      }
    });

    return () => {
      subscription.remove();
    };
  }, [fetchSubscriptions]);

  const handleSubscribeSuccess = useCallback(async () => {
    setPurchaseInProgress(true);

    try {
      await new Promise(res => setTimeout(res, Timeout.timeout2Sec));
      await fetchSubscriptions(); // Refresh subscriptions after a successful purchase
    } catch (e) {
      sentryCaptureException(e, sentryEvents.PURCHASE_FAILED);
    } finally {
      setPurchaseInProgress(false);
    }
  }, [fetchSubscriptions]);

  if (loading || purchaseInProgress) {
    return (
      <CommonSafeAreaView style={globalStyles.backgroundColorChineseBlack}>
        <Header title={'Buttons.BACK'} goBack={goBack} />
        <View style={styles.loader}>
          <ActivityIndicatorComponent visible={true} />
        </View>
      </CommonSafeAreaView>
    );
  }

  return (
    <CommonSafeAreaView style={{ backgroundColor: Color.chineseBlack }}>
      <Header title={'Buttons.BACK'} goBack={goBack} />
      <View style={[globalStyles.backgroundColorJetBlack, globalStyles.flex1]}>
        <ScrollView 
          nestedScrollEnabled 
          style={styles.subContainer}
          showsVerticalScrollIndicator={false}
        >
          {activeSubscriptionData && (
            <>
              <Text
                content={'Labels.myAccount.subscriptionScreen.YourSubscription'}
                style={[styles.primaryText, globalStyles.marginBottom8]}
              />
              <RenderSubscriptionList
                key={`active-${activeSubscriptionData.label}`}
                {...activeSubscriptionData}
                isSubscribed
                activeProductId={activeProductId}
                onSubscribeSuccess={handleSubscribeSuccess}
              />
            </>
          )}

          {subscriptionList.length > 0 && (
            <>
              <Text
                content={'Labels.myAccount.subscriptionScreen.subscriptions'}
                style={[styles.primaryText, globalStyles.marginBottom8]}
              />
              <FlatList
                data={subscriptionList}
                renderItem={({ item }) => (
                  <RenderSubscriptionList
                    key={`sub-${item.label}`}
                    {...item}
                    activeProductId={activeProductId}
                    onSubscribeSuccess={handleSubscribeSuccess}
                  />
                )}
                keyExtractor={(item, index) => `${item.label}-${index}`}
                scrollEnabled={false}
              />
            </>
          )}

          <Text
            content={'Labels.myAccount.subscriptionScreen.allPlansInclude'}
            style={[styles.header2, globalStyles.marginBottom8]}
          />
          <FlatList
            data={PlanList}
            renderItem={({ item }) => 
              <RenderPlanList item={item} />
            }
            keyExtractor={(item, index) => index.toString()}
            scrollEnabled={false}
          />
        </ScrollView>
      </View>
    </CommonSafeAreaView>
  );
};

export default Subscription;
