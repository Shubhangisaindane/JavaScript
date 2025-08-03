/* console.log("Hello world!")
const cowsay = require("cowsay");
console.log(cowsay.say({text : "i am a moooodule",
    e : "o o"
}));
const appName = "Basic Keyword Demo";
const currentDate = new Date();
const daysInWeek = 7;  
let i =0;
while (i<3)
{
    console.log(`Value of counter is : ${i}`);
    i++;
}
console.log(`Value of counter is : ${i}`); 
const fruit = ["Apple","Mango","Orange","Grapes"];
for (i=0;i<fruit.length;i++)
{
    console.log(`Fruit at index ${i} is ${fruit[i]}`);
} 
let temp = 32;
if (temp>30)
{
    console.log("Today's wheather is hot");
}
else if(30>temp>25)
{
    console.log("Today's wheather is normal");
}
else
    {
        console.log("Today's wheather is cold");
    } 
function calculateArea(length, width=length)
{
    return length*width;
} 
let mult = (x,y=x) => x*y;
console.log(`The area of rectangle is ${mult(10,5)}`); 
let sum=0;
for (i=1;i<1000;i++)
{
    if ((i)%3==0 || (i)%5==0)
        sum = sum + i;
}
console.log(`Sum of all numbers divisible by 3 and 5 under 1000 is : ${sum}`); 
let a = 1;
let b = 1;
let c=0;
let sum =0;
while (c<4000000)
{
    c = a+b;
    if (c%2==0)
        sum = sum +c;
    a=b;
    b=c;
}
console.log(`Sum of even numbers is : ${sum}`); */

/*
let n = 10;
let largest =-1;
for (let i=2;i<=n/2;i++)
{
    if (n%i==0 && prime(i) == 1)
    {
        largest = i;
    }
}
function prime(num)
{
    for (let i=2;i<=num/2;i++)
    {
        if (num%i==0)
            return 0;
    }
    return 1;
}
console.log(`Largest prime factor of the number is : ${largest}`); 
let factorial=1;
let num=100;
let sum =0;
function fact(num)
{
    for (let i=num;i>0;i--)
    {
        factorial = factorial*i;
    }
    return factorial;
}
let x = fact(num);
while (x>0)
{
    let digit = x%10;
    sum = sum+digit;
    x = x - digit;
    x = x/10;
}
console.log(`Sum of digits is : ${sum}`); */



/*
let largest;
let i;
let n=9876543210;
let compare = [1,2,3,4,5,6,7,8,9,0];
for (i=0;i<=n;i++)
{
    let x;
    while (x>0)
    {
        let digit = x%10;
        for (let j=0;j<comp.length;j++)
        {
        
        }
    }
}
    */