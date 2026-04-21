import { UserModel } from "../classes/user";

export interface IloginResp {
    data:UserModel;
    message:string;
    token:string;
}
