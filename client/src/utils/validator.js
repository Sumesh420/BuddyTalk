import { isValidUsername } from "6pp";

export function usernameValiidator(username){
if(!isValidUsername(username)) return {isValid:false,errorMessage:"Username is not valid"}
}