// Question 1
function transformToObject(arr){
  return arr.reduce((acc,obj) =>{
    acc[obj.id]=obj.name;
    return acc;
  },{})

}
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const transformed = transformToObject(users);
console.log(transformed);

// question 2

function func(arr){
let result = {};

  for (let item of arr) {
    let typ = item.type;

    if (result[typ]) {
      result[typ]++;
    } else {
      result[typ] = 1;
    }
  }

  return result;


}

 const items = [
  { type: 'fruit' },
  { type: 'vegetable' },
  { type: 'fruit' },
  { type: 'fruit' },
  { type: 'vegetable' },
  { type: 'grain' },
];

const transform = func(items);
console.log(transform);

// Question 3
function flattenAndUnique(arr){
    let flatted=arr.flat(1);
    let flatten= flatted.flat(1);
    let unique=[... new Set(flatten)];
    return unique.sort((a,b)=> a-b);

   return flatten; 
}
const nestedArray = [1, [2, 3], 4, [2, [5, 1]], 3];
const result = flattenAndUnique(nestedArray);
console.log(result);