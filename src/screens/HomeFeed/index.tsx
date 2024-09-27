import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import TabHeader from '@components/TabHeader';
import { Labels } from '@constants/labels';
import NearbyTab from './NearbyTab';
import { styles } from './styles';
import NewsTab from './NewsTab';
import DealsTab from './DealsTab';
import TopBar from '@components/TopBar';
import {
  CREATE_NEW_GAME,
  DUPR_SUCCESS,
  FINAL_RATINGS,
  LOGIN_WELCOME,
  PERSONAL_INFO,
  PROFILE_AVAILABILITY,
  PROFILE_GAME_INFO,
  PROFILE_RATING_NAVIGATION,
  PROFILE_SET_LOCATION,
  SET_STATUS_NAVIGATOR,
  SIGNUP_PASSWORD,
} from '@constants/screens';
import { RootStackParamList } from '@types/navigationTypes';
import { useNavigation } from '@react-navigation/native';
import MyAccount from './MyAccount';
import YourProfile from './YourProfile';
import { navigate, replace } from '@utils/navUtils';
import { useDispatch, useSelector } from 'react-redux';
import { useGetUserDetails } from '@screens/PersonalInfo/hooks/useGetUserDetails';
import { removeUserToken } from '@redux/reducers/authStackSlice';
import { persistor, RootState } from '@redux/store';
import { removeAuthData } from '@redux/reducers/authSlice';
import { unAuthUser } from '@redux/reducers/authRoles';
import Card from '@components/Card';
import Text from '@components/Text';
import ProgressView from '@components/ProgressView';
import RightChevron from '@assets/images/rightChevron';
import { Color, Spacing, Steps } from '@constants/common';
import { DefaultUserImg } from '@assets/images';
import { removeToken } from '@utils/storageUtils';
import { clearUserState } from '@screens/PersonalInfo/reducers/getUserDetailsSlice';
import SignUpModal from '@components/SignUpModal';
import { getUserRole, useUserRole } from '@utils/authRoles';
import { AuthRoles } from '@enums/ENUM';
import { useGetUserRatings } from '@redux/hooks/useGetRatings';
import { Links } from '@constants/links';
import WebPageComponent from '@screens/home/components/WebPageComponent';
import Account from './Account';
import HelpAndSupport from './HelpAndSupport';
import Subscription from './Subscription';
import ChangePassword from './Account/ChangePassword';
import ChangeEmail from './Account/EmailAddress';
import { setShowSignupModal } from '@redux/reducers/bottomTabActionSlice';

type NavigationProp = StackNavigationProp<RootStackParamList>;

const HomeFeed = () => {
  const navigation = useNavigation<NavigationProp>();
  const [tabName, setTab] = useState(Labels.homeFeed.News);
  const [showMyAccount, setShowMyAccount] = useState(false);
  const [showYourProfile, setShowYourProfile] = useState(false);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [privacyPolicyUrl, setPrivacyPolicyUrl] = useState('');
  const [termAndConditionUrl, setTermAndConditionUrl] = useState('');
  const [showAccount, setShowAccount] = useState(false);
  const [showHelpAndSupport, setShowHelpAndSupport] = useState(false);
  const [showEmailAddress, setShowEmailAddress] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);

  const { userData } = useSelector((state: RootState) => state?.reducer?.getUserDetails);
  const { showSignupModal } = useSelector((state: RootState) => state?.reducer?.bottomTabActions);
  const { userRatings } = useGetUserRatings();

  const { getUserDetailAPI } = useGetUserDetails();
  const role = useUserRole();

  const {
    yourProfile,
    yourPickleballRating,
    yourCourts,
    yourAvailability,
    logout,
    changePassword,
    login,
    privacyPolicy,
    termAndConditions,
    account,
    helpSupport,
    subscription,
  } = Labels.myAccount;

  useEffect(() => {
    getUserDetailAPI();
  }, []);

  useEffect(()=>{
  if (showSignupModal) {
  setShowGuestModal(showSignupModal)
  }
  },[showSignupModal])

  const dispatch = useDispatch();

  const tabItemPress = (itemName: string) => {
    setTab(itemName);
  };

  const navigateToMyAccount = () => {
    if (!userData) {
      setShowGuestModal(true);
    } else {
      setShowMyAccount(true);
    }
  };

  const handleCrossOnPress = () => {
    setShowMyAccount(false);
  };

  const handleItemClick = async (label: string) => {
    switch (label) {
      case termAndConditions:
        //Pickleball_Url will be replaced with Term and Condition url once we'll got it.
        setPrivacyPolicyUrl('');
        setTermAndConditionUrl(Links.Pickleball_Url);
        break;
      case privacyPolicy:
        //Pickleball_Url will be replaced with Privacy policy url once we'll got it.
        setPrivacyPolicyUrl(Links.Pickleball_Url);
        setTermAndConditionUrl('');
        break;
      case changePassword:
        navigate(SIGNUP_PASSWORD, {
          email: userData?.email,
          changePassword: true,
        });
        break;
      case login:
        removeToken();
        dispatch(removeUserToken());
        dispatch(unAuthUser());
        dispatch(removeAuthData());
        dispatch(clearUserState());
        persistor.purge();
        break;
      case logout:
        removeToken();
        dispatch(removeUserToken());
        dispatch(unAuthUser());
        dispatch(removeAuthData());
        dispatch(clearUserState());
        persistor.purge();
        break;
      case yourProfile:
        setShowYourProfile(true);
        break;
      case yourPickleballRating:
        if (userRatings && userRatings?.uuid && userRatings?.uuid.length > 0) {
          navigate(PROFILE_RATING_NAVIGATION, {
            screen: FINAL_RATINGS,
          });
        } else {
          navigate(PROFILE_RATING_NAVIGATION);
        }

        break;
      case yourCourts:
        navigate(PROFILE_SET_LOCATION);
        break;
      case yourAvailability:
        navigate(PROFILE_AVAILABILITY, { fromMyAccount: true });
        break;
      case account:
        setShowAccount(true);
        break;
      case helpSupport:
        setShowHelpAndSupport(true);
        break;
      case subscription:
        setShowSubscription(true);
    }
  };

  const handleBack = () => {
    setShowHelpAndSupport(false);
    setShowAccount(false);
    setShowYourProfile(false);
    setShowMyAccount(true);
    setShowSubscription(false);
  };

  const handleStepNavigation = () => {
    const step = userData?.profile_step;
    switch (true) {
      case step === 0:
        navigate(PERSONAL_INFO);
        break;
      case step === Steps.Step1:
        navigate(PERSONAL_INFO, { params: Steps.Step2 });
        break;
      case step === Steps.Step2:
        navigate(PERSONAL_INFO, { params: Steps.Step3 });
        break;
      case step === Steps.Step3:
        navigate(PROFILE_GAME_INFO);
        break;
      case step === Steps.Step4:
        navigate(PROFILE_RATING_NAVIGATION);
        break;
      case step === Steps.Step5:
        navigate(PROFILE_SET_LOCATION);
        break;
      case step === Steps.Step6:
        navigate(PROFILE_AVAILABILITY);
        break;
      default:
    }
  };

  const handleNavigateSignup = () => {
    setShowGuestModal(false);
    handleCrossOnPress();
    dispatch(setShowSignupModal(false))
    replace(LOGIN_WELCOME);
    dispatch(unAuthUser());
  };

  const checkSetStatus = () => {
    return getUserRole(role) === AuthRoles.LOGGEDIN_USER ? false : true;
  };
  const handleAccountSetting = (itemName: string) => {
    switch (itemName) {
      case Labels.myAccount.emailAddress:
        setShowEmailAddress(true);
        break;
      case Labels.myAccount.changePassword:
        setShowChangePassword(true);
        break;
    }
  };

  const renderHomeFeedTabs = () => {
    switch (tabName) {
      case Labels.homeFeed.Nearby:
        return <NearbyTab />
      case Labels.homeFeed.News:
        return <NewsTab />
      case Labels.homeFeed.Deals:
        return <DealsTab />
      default:
        return null
    }
  }

  const onPressStatus = () => {
    if(checkSetStatus()){ // if not logged in
      setShowGuestModal(true)
    }
    else{
      navigation.navigate(SET_STATUS_NAVIGATOR)
    }
  }

  const RenderUI = () => {
    switch (true) {
      case showGuestModal:
        return <SignUpModal handleClose={() => {setShowGuestModal(false); dispatch(setShowSignupModal(false))}} handleSignUp={() => handleNavigateSignup()} />
      case termAndConditionUrl !== '':
        return <WebPageComponent title={termAndConditions} goBack={() => setTermAndConditionUrl('')} url={Links.Pickleball_Url} />
      case privacyPolicyUrl !== '':
        return <WebPageComponent title={privacyPolicy} goBack={() => setPrivacyPolicyUrl('')} url={Links.Pickleball_Url} />
      case !showMyAccount:
        return <View>
          <TopBar
            title={getUserRole(role) === AuthRoles.LOGGEDIN_USER ? userData?.first_name : Labels.homeFeed.Guest_User}
            statusPress={onPressStatus}
            bellIconPress={() => navigation.navigate(CREATE_NEW_GAME, { isEdit: false })}
            // disabled={checkSetStatus()}
            availabilityText={Labels.setStatus.Not_Available}
            navigateToMyAccount={navigateToMyAccount}
            imageUrl={userData?.profile_image}
          />
          {userData && userData?.profile_step !== Steps.Step7 ?
            <Card cardStyle={styles.cardView}>
              <View style={styles.stepCountView}>
                <View>
                  <Text content={Labels.homeFeed.Complete_Your_Profile} />
                  <View style={styles.innerStepView}>
                    <DefaultUserImg
                      color={Color.white}
                      height={Spacing.medium4}
                      width={Spacing.medium4}
                    />
                    <Text
                      content={`${userData?.profile_step}/${Steps.Step7}`}
                      style={styles.textStep}
                    />
                    <ProgressView
                      step={userData?.profile_step}
                      totalSteps={Steps.Step7}
                      stepCount={true}
                      style={styles.progressView}
                    />
                  </View>
                </View>
                <TouchableOpacity onPress={handleStepNavigation} style={styles.rightArrow}>
                  <RightChevron />
                </TouchableOpacity>
              </View>
            </Card> : null}
          <View style={styles.headerStyle}>
            <TabHeader
              selectedTitle={tabName}
              tabSelectedItem={tabItemPress}
              tabHeaders={[
                Labels.homeFeed.Nearby,
                Labels.homeFeed.News,
                Labels.homeFeed.Deals,
              ]}
            />
          </View>
          {renderHomeFeedTabs()}
        </View>
      case showHelpAndSupport:
      case showEmailAddress:
        return <ChangeEmail title={Labels.myAccount.emailAddress} handleBack={() => setShowEmailAddress(false)} userEmail={userData?.email} />;
      case showChangePassword:
        return <ChangePassword title={changePassword} handleBack={() => setShowChangePassword(false)} />;
      case showHelpAndSupport:
        return <HelpAndSupport title={helpSupport} handleGoBack={handleBack} />
      case showSubscription:
        return <Subscription title={subscription} handleBack={handleBack} />
      case showMyAccount && showAccount:
        return <Account title={account} handleGoBack={handleBack} handleAccountSetting={handleAccountSetting} />
      case showMyAccount && !showYourProfile:
        return <MyAccount
          handleCrossOnPress={handleCrossOnPress}
          handleItemClick={handleItemClick}
        />
      case showMyAccount && showYourProfile:
        return <YourProfile handleBack={handleBack} handleSave={handleBack} />
    }
  };

  return <View style={styles.container}>{RenderUI()}</View>;
};

export default HomeFeed;
