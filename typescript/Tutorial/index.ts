//Infer types (implicit type)
// let username = "jion";
// username = 10;
// let age =22;
// age="abcd";



//Defining Tyes (Explicit types) 
// let username:string = "Jion";
// let age: number = 10_000;
// let isAlive:boolean = true;
// let skills: string[] = ["TS","CSS","HTML"]; 
// let count: number[] = [1,2,3,4,5];
// let userDetails: {name:string; age:number} = {
//     name:"JB",
//     age:33
// }
// userDetails.age=22




//Interface
// interface Details {
//     name:string;
//     age:number;
//     getName:() => void;
// }
// let userDetails: Details = {
//     name:"JB",
//     age:33,
//     getName() {
//         console.log(userDetails.name);
//     },

// }
// let adminDetails: Details = {
//     name:"JB",
//     age:33,
//     getName() {
//         console.log(adminDetails.name);
//     },
// }



// //Type
// type Details = {
//     name:string;
//     age:number;
//     getName:() => void;
// }
// let userDetails: Details = {
//     name:"JB",
//     age:33,
//     getName() {
//         console.log(userDetails.name);
//     },

// }




//Union or Optional
//For example the age property is need to be number and sometimes it needed as string,so we can use union('|') operator.
// type Details = {
//     name: string,
//     age: number | string,
//     getName?:() => void//? symbol make this property optional so in object if it does not have this property it does not matter it works.
// }
//so here age can be number or string , there will be no error shown.

// let student:Details = {
//     name:"Alice",
//     age:"20",

// }
//Without explicitly giving the type it also works, but this is the recommanded way
// let skills: (number|string)[] = [1,2,3,"1","HTML","CSS"];




//Functions
// type Details = {
//     name: string,
//     age: number | string,
// }
// let student:Details = {
//     name:"Alice",
//     age:"20",
// }
//passing object in the function and in fun we can mention the return type
// function getUsername(studentDetails:Details): string{
//     console.log(student.name);
//     return student.name;
// }
// const newName = getUsername(student);




//Named Types
//here we create ourown type so we would not make spelling mistake,the allowed values are suggested
// type StatusType = "pending"|"completed"|"failed";
// let currentStatus:StatusType;
// //from API
// const response = "pending";
// if (response === "pending"){
//     currentStatus="completed";
// }




//Function overloading
//The type string | number means "could be either". TypeScript can't prove that
// num1 and num2 are the same kind at the point of the +, 
// so it has to allow for mixed cases like string + number and number + string.
//  It rejects the code because + means two different things (addition vs concatenation) and 
// it can't tell which you intend.
//so simply return num1+num2 causes error to solve that we need to do like below.
// function add(num1: string | number, num2: string | number):string | number {
//     if(typeof num1 === "number" && typeof num2 === "number"){
//         return num1+num2;
//     }
//     return String(num1)+String(num2);
// }

//The above kind of solution is little messy to overcome that we can use 'any'type like in below
//Here we need to specify the type in 'any' by function overloading
// function add(num1: string, num2:string): string
// function add(num1: number, num2:number): number
// function add(num1:any, num2:any): any{
//     return num1 + num2;
// }

// add(3, 4);
// add("4","2");




//Generics
/*This is more advanced solution than function overloading
it is represented by <> in the code*/
// function getAge<T>(age:T): T{
//     return age;
// }
/*When we use <> it automatically detect the para type and perform the operation
but if we want to specify the type overselfs the we can do it it fun call using <>*/
// getAge<number>(22);//type specified
// getAge("22");//type automatically detected

// type UserDetails = {
//     name:string,
//     salary:number
// }
// type AdminDetails = {
//     username:string,
//     age:string
// }

// const userDetails:UserDetails = {
//     name:"JB",
//     salary:80000,
// }
// const adminDetails:AdminDetails = {
//     username:"admin",
//     age:"22"
// }
// function getDetails<T>(details:T): T{
//     return details;
// }
// const userValue = getDetails<UserDetails>(userDetails);
// const adminValue = getDetails<AdminDetails>(adminDetails);


//Enums
// type StatusType = "pending"|"completed"|"failed";
//In some cases the status value can be numbers so we can use enum
// enum StatusType {
//     PENDING,//status==0, here we can also use string like 'pending' instead of number
//     COMPLETED,//status==1
//     FAILED//status==2
// }
// function getStatus(oderId:string, status:StatusType){
//     console.log(oderId,"==",status)
// }
// getStatus("123",StatusType.COMPLETED);


//any/unknown

let userName: any = 33;
userName.length;//any is not a good method because here the .length does not show any error even if the data is number

//when data being fetched from the API is unknown
let namesss: unknown = "";
//here when do any operation we do not get any suggestion because of the unknown
const newVal = namesss as string;
newVal.length;//now all the string operations are suggested after converting to string


//never 
//we are throwing an error nothing is return so we can use never
function throwError(message: string) :never{
    throw new Error(message);
}
//void
//void are used usually when nothing is return
function logMessage(message:string): void{
    console.log(message);
}

//null
//it is used when the initally the variable value is not known
let names :string | null = null;
 