// let students = ["Alice", "Bob", "Charlie", "David", "Eve"];
// // console.log(students [1]);

// let [a, b, c, d, e] = students;
// console.log(a);
// console.log(e);


let person = {
    name: "john",
    age: 30,
    city: "New York"
};

console.log(person.name);
console.log(person["name"]);

let { name, age, city,} = person
console.log(name);
console.log(age);
console.log(city);