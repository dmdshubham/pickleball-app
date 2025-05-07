declare module 'react-native-config' {
    export interface NativeConfig {
        ENV?: string;
        APP_ID?: string;
        USER_ID?: string;
        NICK_NAME?: string;
        ACCESS_TOKEN?: string;
        BASE_URL?: string;
        GOOOGLE_KEY?: string;
        ADJUST_COM_APP_TOKEN?: string;
        ADJUST_COM_DEVICE_INFO_TOKEN?: string;
        ADJUST_COM_NET_INFO_TOKEN?: string;
        ADJUST_COM_TIMEZONE_INFO_TOKEN?: string;
        AMLITUDE_API_KEY?: string;
        REACT_APP_REVCAT_APPLE_KEY?: string;
        REACT_APP_REVCAT_ANDROID_KEY?:string;
        BEAM_INSTANCE_ID?: string;
    }
    
    export const Config: NativeConfig;
    export default Config;
  }
