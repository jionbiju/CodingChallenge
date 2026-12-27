"use strict";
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

