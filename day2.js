/* 
const myObject = 
{
    "name":"Alice",
    "age":25,
    "isStudent":true,
    "hobbies":["reading","coding"],
    "address":
    {
        "city":"New York",
        "zipCode":"10001"
    }
}
console.log(myObject.name);
console.log(myObject.age);
console.log(myObject.isStudent);
console.log(myObject.hobbies[0]);
console.log(myObject.address.city);
console.log(myObject.address.zipCode);
*/

/*
let i;
let sum=0;
const num = [];
for (i=0;i<10;i++)
{
    num[i]=(i+1)*3;
    if (num[i]%5==0)
        sum = sum + num[i];
    console.log(num[i]);
}
console.log(`sum is : ${sum}`);
*/

/*
const b =[];
let i;
for (i=1;i<=10;i++)b.push(i);
//b.map(x=>x*3).filter(x=>x%5==0).reduce((a,x)=>a+x);
console.log(b.map(x=>x*3).filter(x=>x%5==0).reduce((a,x)=>a+x));
*/

/*
const a=[-5,2,-5,2,6,3,4,-2,4];
//a.filter(x=>x>0).reduce((a,x)=>a+x);
console.log(a.filter(x=>x>0).reduce((a,x)=>a+x));
*/

/*
const users=
[
    {name:"Alice",age:25},
    {name:"Bob",age:30},
    {name:"Charlie",age:25}
]
for (let i=0;i<users.length;i++)
{
    console.log(users[i].age);
}
let avg = (users.reduce((average,value)=>
    {return average+value.age}, 
    0));

console.log(`Average age : ${avg/users.length}`);
*/


