export interface LoginEndpointParams {
    email: string; 
    password: string;
}
export interface GameInfoEndpointParams {
    Singles: Array<string>; 
    Doubles: Array<string>;
    Other: Array<string>;
}
export interface UpdateProfileImageEndpointParams {
    file: string; 
}
