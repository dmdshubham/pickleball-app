import React, { useEffect, useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import Text from '@components/Text';
import { DefaultUserImg } from '@assets/images';
import { MyGroupFriendListProps } from '@components/MyGroupCard/Types';
import { USER_PROFILE_OTHER } from '@constants/screens';
import { navigate } from '@utils/navUtils';
import { CountInt, Timeout } from '@constants/common';
import { createStyles } from './styles';
import useCreateNewGroup from '@redux/hooks/useCreateNewGroup';
import { useSelector } from 'react-redux';
import { RootState } from '@redux/store';
import { fixUserDuprRating, getUserAddress } from '@utils/commonUtils';
import { useTheme } from '@styles/theme/ThemeProvider';
import CommonAlertModal from '@components/CommonAlertModal';

const MyGroupFriend: React.FC<MyGroupFriendListProps> = ({
  item,
  noRightButton,
  isGroup,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [duprSingles, setDuprSingles] = useState<number | null>(null);
  const [duprDoubles, setDuprDoubles] = useState<number | null>(null);
  const [showUnFriendGameModal, setShowUnFriendGameModal] =
    useState<boolean>(false);
  const [duprSkinnySinglesRating, setDuprSkinnySinglesRating] = useState<
    number | null
  >(null);
  useEffect(() => {
    setDuprSingles(
      fixUserDuprRating(
        item?.dupr_id
          ? item?.dupr_singles
          : (item?.self_skill_singles ?? item?.rating_singles),
      ),
    );
    setDuprDoubles(
      fixUserDuprRating(
        item?.dupr_id
          ? item?.dupr_doubles
          : (item?.self_skill_doubles ?? item?.rating_doubles),
      ),
    );
    setDuprSkinnySinglesRating(
      fixUserDuprRating(
        item?.self_skill_skinny_singles ?? item?.rating_skinny_singles,
      ),
    );
  }, [item]);

  const openUserDetails = () => {
    navigate(USER_PROFILE_OTHER, {
      userId: item?.uuid,
    });
  };

  const { userData } = useSelector(
    (state: RootState) => state?.reducer?.getUserDetails,
  );

  const { groupObj, addMemberIntoGroupApi, removeMemberIntoGroupApi } =
    useCreateNewGroup();

  function renderButton() {
    if (userData?.uuid !== groupObj?.created_by_uuid) {
      return null;
    }

    if (userData?.uuid === item?.uuid) {
      return null;
    }
    if (noRightButton) {
      return null;
    }
    if (
      groupObj?.members?.map(member => member?.uuid)?.includes(item?.uuid) &&
      !isGroup
    ) {
      return (
        <View style={[styles.followButtonNew, styles.btnColor]}>
          <Text content={'Labels.scramble.added'} style={styles.buttonText} />
        </View>
      );
    }

    if (isGroup) {
      return (
        <TouchableOpacity
          style={[styles.followButtonNew, styles.btnColor]}
          onPress={() => setShowUnFriendGameModal(true)}>
          <Text
            content={'Labels.gameScreen.remove'}
            style={styles.buttonText}
          />
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity
        style={styles.followButtonNew}
        onPress={() => addMemberIntoGroupApi(item)}>
        <Text content={'Labels.scramble.add'} style={styles.followButtonText} />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={openUserDetails} style={styles.userItem}>
      {item.profile_image ? (
        <Image
          source={{ uri: item.profile_image }}
          style={[styles.imageWrapper, styles.avatar]}
        />
      ) : (
        <View style={[styles.imageWrapper, styles.defaultImage]}>
          <DefaultUserImg />
        </View>
      )}
      <View style={styles.innerView}>
        <View style={styles.borderLine}>
          <Text
            style={styles.name}
            content={`${item.first_name} ${item.last_name}`}
          />
          {getUserAddress(item) ? (
            <Text
              content={getUserAddress(item)}
              style={styles.details}
              numberOfLines={CountInt.count1}
            />
          ) : null}
          <Text
            content={`D: ${duprDoubles}  S: ${duprSingles}  SS: ${duprSkinnySinglesRating}`}
            style={styles.ratings}
          />
        </View>
        {renderButton()}
      </View>
      <CommonAlertModal
        showBlurBackground
        isSheetVisible={showUnFriendGameModal}
        setSheetVisible={setShowUnFriendGameModal}
        content={'Labels.brackets.unfriendUserDesc'}
        onPressFilledButton={() => {
          setShowUnFriendGameModal(false);
          setTimeout(() => {
            removeMemberIntoGroupApi(item);
          }, Timeout.timeout100);
        }}
        onPressTransparentButton={() => {
          setShowUnFriendGameModal(false);
        }}
      />
    </TouchableOpacity>
  );
};

export default MyGroupFriend;
