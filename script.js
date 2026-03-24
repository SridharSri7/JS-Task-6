// Spread & Reast Operator

// Task-1

let a1 = [10,20]
let b1 = [30,40]

let ab1 = [...a1,...b1]
console.log(ab1)

// Task-2

let a2 = [...a1,30,40,50]
console.log(a2);

// Task-3

let a3 = {
    name : "Sridhar.U",
    age : 22,
    salary : 20000
}

let b2 = {
    name : "Sridhar.U",
    age : 22,
    salary : 30000
}

let ab2 = {...a3,...b2}
console.log(ab2);

// Task-4

function rest(...nums){
    let sum = 0
    for (i=0 ; i < nums.length ; i++){
        sum = sum + nums[i]
    }
    console.log(sum);
    
}
rest(2,4,6,8)

// Task-5

function rest2(a,b,...c){
    console.log(a);
    console.log(b);
    console.log(c);
}
rest2(1,2,3,4,5,6,7,8,9,10)

// --------------------------- Destructuring ----------------------------

// Task-6

// let a4 = [5,10,15,20]
// let [a,b,c,d] = a4

// console.log(a,b,c,d);

// Task-7

let a5 = 10;
let b4 = 20;

[a5,b4] = [b4,a5]
console.log(a5);
console.log(b4);

// Task-8

let nested1 = [1,[2,[3,[4]]]]
let [a,[b,[c,[d]]]] = nested1

console.log(a,b,c,d);

// Task-9

let objDe1 = {
    name : "john",
    age: 25
}

let {name,age} = objDe1
console.log(name,age);

// Task-10

let objDe2 = {
    name2 : "Sri",
    age2: 22
}
let {name2,age2,salary = 20000} = objDe2
console.log(salary);

// ---------------------------- Basic Array Operations -------------------------

// Task-11

let a6 = [1,2,3,4,5]
a6.push(6,7)
console.log(a6);

// Task-12

let b6 = a6.pop()
console.log(a6);

// Task-13

a6.shift()
console.log(a6);

// Task-14

a6.unshift(0,1)
console.log(a6);

// Task-15

a6.splice(3,2)
console.log(a6);

// --------------------------- Slice / Splice / Flat ----------------------------------

// Task-16

let salaries = [10000,20000,30000,40000,50000,60000]

let sliced = salaries.slice(3)
console.log(sliced);

// Task-17

salaries.splice(3,2,41000,51000)
console.log(salaries);

// Task-18

let a7 = [1,[2,[3,[4]]]]
let flatted = a7.flat(Infinity)
console.log(flatted);

// Task-19

let b7 = [1,[2,[3,[4]]]]

let flatted2 = b7.flat()
console.log(flatted2);

// Task-20

salaries.splice(3,0,40000)
salaries.splice(5,0,50000)
console.log(salaries);

// ------------------------- Searching & Checking ------------------------------

// Task-21

let a8 = [10,20,30,40,50,60]
console.log(a8.includes(30));

// Task-22

let b8 = a8.indexOf(30,2)
console.log(b8);

// Task-23

let a9 = [1,5,3,5,2]
let lastindex1 = a9.lastIndexOf(5)
console.log(lastindex1);

// Task-24

let positivenums = a9.every(nums => nums > 0)
console.log(positivenums);

// Task-25

let b9 = [10,15,20,25,50,55,60]

let greater50 = b9.some(num => num > 50)
console.log(greater50);

// Task-26

let a10 = [10,2,100,1]
let b10 = a10.sort( (a,b) => a-b)
console.log(b10);

// Task-27

console.log(a10.sort((a, b) => b-a));


// Task-28

let emp = [

    {name : "vignesh.s", salary :35000},
    {name : "Gokul.S", salary : 30000},
    {name : "sridhar.U", salary : 25000}

]

emp.sort((a,b) => a.salary - b.salary)
console.log(emp);


// Task-29

let a11 = [10,2,100,1]
let b11 = a11.reverse()
console.log(b11);

// Task-30

// -------------------------- Higher Order Function ---------------------------------

// Task-31 

let a12 = [11,22,33,44,55,66,77,88,99]
let b12 = a12.forEach(num => console.log(num))

// Task-32

let a13 = [2,4,6,8,10]

let b13 = a13.forEach( num => {
    return num*2
})

console.log(b13);

// Task-33

let a14 = [1,2,3]
let b14 = a14.map( num => {
    return num*2
})
console.log(b14);

// Task-34

let namelist = ["sridhar","gokul","vignesh","ajith","jayanth","kevin"]

let Uppercse = namelist.map( name => name.toUpperCase())
console.log(Uppercse);

// Task-35

let emp2 = [

    {name : "vignesh.s", salary :35000},
    {name : "Gokul.S", salary : 30000},
    {name : "sridhar.U", salary : 25000}

]

let onlysal = emp2.map( emp => emp.salary )
console.log(onlysal);

// Task-36

let greatersal = emp2.filter( emp => {
    return emp.salary  > 20000
} )

console.log(greatersal);

// Task-37

let values1 = [1,2,3,4,5,6,7,8,9,10]

let evennum = values1.filter(num => {
    return num%2 === 0
})
console.log(evennum);

// Task-38

let fruits = ["apple","orange","grapes","cherry","banana"]

let longWords = fruits.filter(fruit => {
    return fruit.length > 5
})
console.log(longWords );

// Task-39

let values2 = [10,30,50,70,90]

let find1 = values2.find(num => num > 50)
console.log(find1);

// Task-40

let emp3 = [
    {name:"john",salary:20000},
    {name:"ben",salary:30000},
    {name:"alan",salary:40000}
]

let fstemp3 = emp3.find(emp => emp.salary > 30000)
console.log(fstemp3);

// Task-41

let a15 = [10,20,30]

let b15 = a15.reduce((accumulator,currentvalue) => {
    return accumulator + currentvalue
},0)
console.log(b15);

// Task-42

let a16 = [20,25,30,35,40]

let b16 = a16.reduce((max,current) => {
    return current > max ? current : max
},a16[0])
console.log(b16);

// Task-43

let count = a16.reduce( num => num + 1, 0)
console.log(count);

// Task-44

let a17 = a16.reduce( (acc,curr,index) => {
    acc[index] = curr;
    return acc 
},{})
console.log(a17);

// Task=45

let emp4 = [
    {name:"john",salary:20000},
    {name:"ben",salary:30000},
    {name:"alan",salary:40000}
]

let totalsal = emp4.reduce((total, emp) => total + emp.salary, 0)
console.log(totalsal);

// ------------------- Conversion -------------------------

// Task-46

let a18 = [1,2,3]

let string = a18.toString()
console.log(string);

// Task-47

let join = a18.join("-");
console.log(join);

// Task-48

let a19 = "1,2,3,4,5"

let arr = a19.split(",").map(Number)
console.log(arr);

// Task-49

let nestedarr = [1,[2,[3,[4]]]]

let flatarr = nestedarr.flat(Infinity)
let str = flatarr.toString()
console.log(str);

// Task-50

let words = ["Hello","I","am","software","engineer"]

const sentence = words.join(" ")
console.log(sentence);

const sentence2 = words.map(word => word.charAt(0).toUpperCase() + word.slice(1))
.join(" ")
console.log(sentence2);

// Bonus(Real-World Tasks)

// Task-51

const Cart = [
    { item: "shirt", price : 700, quantity: 2},
    { item: "pant", price : 1000, quantity: 1},
    { item: "shoes", price : 500, quantity: 3},
    
]

let totalValue = Cart.reduce((sum,product) => {
    return sum + (product.price * product.quantity )
},0)

console.log(totalValue);

// Task-52

let products = [
    {item : "Mobile", price : 20000},
    {item : "Tv", price : 15000},
    {item : "speaker", price : 10000},
]

console.log(products.filter(product => product.price > 10000 ));

// Task-53

console.log(products.filter(product => {
    return product.item.includes("Tv")
}));

// Task-54

let a20 = [1,2,3,3]
let b20 = [...new Set(a20)]
console.log(b20);

// Task-55

let employes3 = [
    {person: "1", salary : 10000},
    {person: "2", salary : 12000},
    {person: "3", salary : 11000}
]

let group = employes3.reduce((acc,emp) => {
    let key = emp.salary < 3000 ? "low" : "high";
    acc[key] = acc[key] || [];
    acc[key].push(emp)
    return acc;
},{})

console.log(group);
