// let name = "PJ";
// let age = 31;
// console.log(`Hello my name is ${name} and i am ${age} years old `)



const numbers = [1,2,3,4,5];
const squares = Arr => Arr.map(x => x * x);
console.log(squares(numbers))


const nums = [1,2,3,]
const newNums = [...nums,4]
console.log(newNums)
//es6 practice sheet 



let app = "Todo+";
let count = 0; 
count = count + 1
console.log(count);




const triple = n => n * 3;
console.log(triple(4));





// name
// const tasks = 3;
// const msg = `Hello ${name}, you have ${tasks} tasks.`
// console.log(msg)



const todo = {id: "t1", text: "Learn ES6", completed: false};
const { text, completed } = todo
console.log(todo)

// const arr = [10,20,30,40,50];
// const [a,b,...others] = arr
// console.log(a,b,others)



const topics = ["HTML", "CSS", "JS"];
const newTopics = [..."REACT"]


const base = { theme: "light", items: 0 };
const override = { items: 3 };
const newBase = {...base,...override};



// const todos = [
//   { id: "a", text: "Read", completed: false },
//   { id: "b", text: "Cook", completed: true },
//   { id: "c", text: "Sleep", completed: false },
// ];

// const result = todos.map(t => `${t.completed ? "[x]": "[]"} ${t.text}`);
// console.log(result);

// const notDone = todos.filter(t => t.id !=="b");
// console.log(notDone);


// const nowDone = todos.map(t => t.id ==="a" ? {...t, completed: true} : t);
// console.log(nowDone)



// const user = { id: 1, name: "Sara", secret: "xyz" };
// const {secret, ...rest} = user ;
// const user1 = rest;
// console.log(user1)

// const todos = [
//   { id: "a", text: "  Learn  " },
//   { id: "b", text: " ES6 " },
// ];

// const result = todos.map(t => ({...t, text: t.text.trim().toLowerCase()}));
// console.log(result)

const addUnique = (todos, text) => {
    const clean  = text.trim();
    if (!clean) return todos;

    const exists = todos.some(t => t.text.toLowerCase() === clean.toLowerCase());
    if (exists) return todos;

    const newTodo = {
        id: (crypto?.randomUUID?.() || Date.now().toString()),
        text: clean,
        completed: false,
    };
    return [...todos,newTodo];
}


const replaceById = (list, id, patch) => {
    return list.map(item => item.id === id ? {...item, ...patch} : item);
}

const todos = [
  { id: "a", text: "react", completed: false },
  { id: "b", text: "cooking", completed: true },
  { id: "c", text: "reading", completed: false },
];

const result = todos.filter(t => !t.completed).map(t => t.text.toUpperCase()).sort();
console.log(result);


const name = data?.user?.profile?.name ?? "Guest";