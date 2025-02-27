import { UserDetailsProps } from '@components/ProfileRatingCard/types';

interface ScannedUserInfo {
  city: string;
  first_name: string;
  followers_count: string;
  following_count: string;
  gender: string;
  handle: string | null;
  is_followed: boolean;
  last_name: string;
  matches: string;
  profile_image: string;
  state: string;
  uuid: string;
}

export const changePlayerObj = (apiPlayerObj: any) => {
    let playerObj: UserDetailsProps = {
        userId: "",
        ratings: '',
        profileImage: '',
        userName: '',
    }
    if(apiPlayerObj){
        playerObj.userId = apiPlayerObj.member_id;
        playerObj.ratings = '0.0';  // Rating to be decided
        playerObj.profileImage = apiPlayerObj.profile_picture;
        playerObj.userName = `${apiPlayerObj.first_name} ${apiPlayerObj.last_name}`;
    }
    return playerObj;
  }

  export const updateScannedUserData = (response: ScannedUserInfo) => {
    let updatedData = {
      uuid: response.uuid,
      first_name: response.first_name,
      last_name: response.last_name,
      gender: response.gender,
      city: response.city,
      state_title: response.state,
      country_title: '',
      dupr_singles: 0,
      dupr_doubles: 0,
      profile_picture_url: response.profile_image,
      world_pickleball_rating_singles: 0,
      world_pickleball_rating_doubles: 0,
      world_pickleball_rating_mixed: 0,
    };
    return updatedData;
  };