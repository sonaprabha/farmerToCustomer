export class UserData {
    email:string
    password:string

    constructor() {
        this.email = '';
        this.password = '';
    }

}

export class UserModel{
    name:string
    email:string
    password:string
    roleId:number
    phone:string
    address:string
    createdAt:Date

    constructor(){
        this.name='';
        this.email='';
        this.password='';
        this.roleId= 0;
        this.phone='';
        this.address='';
        this.createdAt=new Date();  
    }
}