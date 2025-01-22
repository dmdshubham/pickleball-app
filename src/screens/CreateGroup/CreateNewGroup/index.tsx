/* eslint-disable complexity */
import React, { useCallback, useEffect, useState } from 'react';
import { TouchableOpacity, View, ScrollView, Image } from 'react-native';
import {
  ButtonRole,
  FontSizes,
  Fonts,
  ResizeMode,
  SkillLevelRange,
  Spacing,
  Steps,
} from '@constants/common';
import SectionBlock from '../components/SectionBlock';
import { CreateGroupTypeData } from '../../../data/createGameData';
import { NewGroup, SkillSelectionMode } from '@enums/ENUM';
import { styles } from './styles';
import Text from '@components/Text';
import Input from '@components/TextInput';
import SkillRatingsFilter from '@components/Filters/SkillRatingsFilter';
import OnboardingFooter from '@components/Footer/Onboarding';
import { goBack } from '@utils/navUtils';
import { ProfileEdit, ProfilePic } from '@assets/images';
import ImagePickerModal from '@components/ImagePicker';
import { CreateNewGroupProps, SelectedValueProps } from '../types';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { useDispatch } from 'react-redux';
import { fetchGameDictionaryInfo } from '@redux/reducers/createGroupSlice';
import { AppDispatch } from '@redux/store';
import { amplitudeTrackEvent } from '@analytics/amplitudeAnalytics';
import { amplitudeEvents } from '@analytics/amplitudeEvents';
import { CREATE_NEW_GROUP } from '@constants/screens';
import useUserTrackingProps from '@hooks/useUserTrackingProps';

const CreateNewGroup = ({
  setCurrentStep,
  setPageValues,
  preselectedValue,
}: CreateNewGroupProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { gameFormatInfo, updateGroupImageApi, uploadImageLink } =
    useCreateNewGroup();

  const gameTypeData = CreateGroupTypeData ? CreateGroupTypeData : [];
  const [groupFormatdata, setGroupFormatData] = useState(gameFormatInfo);
  const [data, setData] = useState(JSON.parse(JSON.stringify(gameTypeData)));
  const [groupDescription, setGroupDescription] = useState<string>('');
  const [groupName, setGroupName] = useState<string>('');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [profilePic, setProfilePic] = useState<string>('');
  const [gameType, setGameType] = useState<string>('');
  const [selectedGameFormat, setSelectedGameFormat] = useState<number[]>([]);
  const [skillLevel, setSkillLevel] = useState<{ min?: string; max?: string }>({
    min: '',
    max: '',
  });
  const [ratingRangeData, setRatingRangeData] = useState(
    JSON.parse(JSON.stringify(SkillLevelRange)),
  );
  const userProps = useUserTrackingProps();

  useEffect(() => {
    if (gameFormatInfo) {
      const updatedGameFormatInfo = gameFormatInfo.map(format => ({
        ...format,
        content: [
          { id: 0, isSelected: false, title: NewGroup.ALL },
          ...(format.content || []),
        ],
      }));
      setGroupFormatData(updatedGameFormatInfo);
    }
  }, []);

  useEffect(() => {
    // Check if going back while creating the group
    if (preselectedValue?.group_name) {
      setGroupName(preselectedValue?.group_name ?? '');
      if (preselectedValue.is_private)
        data[0].content[1].isSelected = true; // Private
      else data[0].content[0].isSelected = true; // Public
      setData(data);
    }
    if (preselectedValue?.group_description)
      setGroupDescription(preselectedValue?.group_description ?? '');
    if (preselectedValue?.group_image)
      setProfilePic(preselectedValue?.group_image ?? '');
    if (preselectedValue?.game_formats_id.length) {
      const selectedFormats = groupFormatdata[0]?.content.map(format => {
        if (
          preselectedValue?.game_formats_id.some(
            selectedId => selectedId === format.id,
          )
        ) {
          format.isSelected = true;
        }
        return format;
      });
      groupFormatdata[0].content = selectedFormats;
      setGroupFormatData(groupFormatdata);
    }
  }, [preselectedValue]);


  useEffect(() => {
    dispatch(fetchGameDictionaryInfo());
  }, []);

  const checkNextButton = () => {
    if (
      groupName &&
      groupDescription &&
      profilePic &&
      skillLevel.max &&
      skillLevel.min
    ) {
      return ButtonRole.primary;
    } else {
      return ButtonRole.default;
    }
  };

  const extractIdFromArray = (val: SelectedValueProps[]) => {
    const updatedArray = val?.map(item => item.id);
    setSelectedGameFormat(updatedArray);
  };

  const renderGameType = ({ item, index }: any) => (
    <SectionBlock
      key={index}
      slugIndex={index}
      title={item.title}
      content={item.content}
      dataSource={data}
      setDataSource={setData}
      selectedValue={(val: SelectedValueProps) => setGameType(val.title)}
    />
  );

  const renderGameFormats = ({ item, index }: any) => (
    <SectionBlock
      key={index}
      slugIndex={index}
      title={item.title}
      content={item.content}
      dataSource={groupFormatdata}
      setDataSource={setGroupFormatData}
      selectedValue={val => {
        if (Array.isArray(val)) {
          extractIdFromArray(val);
        }
      }}
      selectMultiple
    />
  );

  const handleEdit = () => {
    setModalVisible(true);
  };

  const handleClose = () => setModalVisible(false);

  const createGameParams = {
    group_image: uploadImageLink,
    group_name: groupName,
    group_description: groupDescription,
    is_private: gameType === NewGroup.PUBLIC ? false : true,
    game_formats_id: selectedGameFormat ?? [],
    skill_min_level: skillLevel.min?.replace('+', ''),
    skill_max_level: skillLevel.max?.replace('+', ''),
  };

  const onClickNext = useCallback(() => {
    setPageValues(createGameParams);
    setCurrentStep(Steps.Step2);
    amplitudeTrackEvent(amplitudeEvents.CREATE_GROUP, userProps, {
      screenName: CREATE_NEW_GROUP,
    });
  }, [setCurrentStep, Steps.Step2, createGameParams]);

  const isButtonDisabled =
    groupName && groupName && profilePic && skillLevel.max && skillLevel.min
      ? false
      : true;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text
          content={'Labels.newGroup.CreateNewGroup'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontLarge4}
          style={styles.setLoc}
        />
        <Text
          content={'Labels.newGroup.CreateGroupSubText'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          style={styles.setLoc}
        />

        <View style={styles.profilePicWrapper}>
          {profilePic ? (
            <Image
              style={[styles.imageStyle]}
              resizeMode={ResizeMode.cover}
              source={{ uri: profilePic }}
            />
          ) : (
            <ProfilePic
              height={Spacing.spacing156}
              width={Spacing.spacing156}
            />
          )}
          <TouchableOpacity onPress={handleEdit} style={[styles.profileEdit]}>
            <ProfileEdit size={Spacing.large2} />
          </TouchableOpacity>
        </View>

        {data &&
        data?.map((item, index) =>
            renderGameType({ item, index })
          )}

        <View style={styles.inputContainerStyle}>
          <Input
            value={groupName}
            onChangeText={value => setGroupName(value)}
            placeholder={'Labels.newGroup.GroupNamePlaceholder'}
            label={'Labels.newGroup.GroupName'}
            containerStyle={styles.innerInputStyle}
          />
        </View>
        <Input
          value={groupDescription}
          onChangeText={value => setGroupDescription(value)}
          label={'Labels.newGroup.GroupDescription'}
          placeholder={'Labels.newGroup.GroupDescriptionPlaceholder'}
          containerStyle={styles.innerInputStyle}
        />
        <SkillRatingsFilter
          selectedSkillRating={setSkillLevel}
          ratingListStyle={styles.ratingButtonBg}
          SkillLevelRangeData={ratingRangeData}
          setRatingRangeData={setRatingRangeData}
          scrollEnabled={false}
          selectionMode={SkillSelectionMode.single}
        />
        <Text
          content={'Labels.newGroup.GroupFormats'}
          fontFamily={Fonts.workSansMedium}
          fontSize={FontSizes.fontMedium1}
          style={styles.formatText}
        />
        {groupFormatdata.map((item, index) =>
          renderGameFormats({ item, index, type: NewGroup.GROUP_FORMAT }),
        )}
      </ScrollView>
      <View style={styles.footerBg}>
        <OnboardingFooter
          style={styles.footerStyle}
          coverFullWidth={true}
          backTitle={'Buttons.CANCEL'}
          nextTitle={'Buttons.NEXT'}
          role={checkNextButton()}
          onBackPress={() => goBack()}
          onNextPress={onClickNext}
          isNextDisable={isButtonDisabled}
        />
      </View>
      <ImagePickerModal
        modalVisible={modalVisible}
        handleClose={handleClose}
        setProfilePic={setProfilePic}
        profilePic={profilePic}
        setModalVisible={setModalVisible}
        hitUpdateProfileImageApi={updateGroupImageApi}
      />
    </View>
  );
};

export default CreateNewGroup;
