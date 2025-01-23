import { UserDetailsProps } from "@components/ProfileRatingCard/types";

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