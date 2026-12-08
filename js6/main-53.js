// Задание 1.
// Дан массив пользователей:
// const users = [
//   { name: 'Alex', age: 24, isAdmin: false },
//   { name: 'Bob', age: 13, isAdmin: false },
//   { name: 'John', age: 31, isAdmin: true },
//   { name: 'Jane', age: 20, isAdmin: false },
//]
// Добавьте в конец массива двух пользователей:
// { name: 'Ann', age: 19, isAdmin: false },
// { name: 'Jack', age: 43, isAdmin: true }
const users = [
  { name: "Alex", age: 24, isAdmin: false },
  { name: "Bob", age: 13, isAdmin: false },
  { name: "John", age: 31, isAdmin: true },
  { name: "Jane", age: 20, isAdmin: false },
];

const newUser1 = { name: "Ann", age: 19, isAdmin: false };
const newUser2 = { name: "Jack", age: 43, isAdmin: true };
users.push(newUser1, newUser2);
console.log(users);
// Задание 2.
// Используя массив пользователей users из предыдущего задания, напишите функцию getUserAverageAge(users), которая возвращает средний возраст пользователей.
function getUserAverageAge(users) {
  let totalAge = 0;
  users.forEach((element) => {
    totalAge += element.age;
  });
  return totalAge / users.length;
}
console.log(getUserAverageAge(users));
// Задание 3.
// Используя массив пользователей users из предыдущего задания, напишите функцию getAllAdmins(users), которая возвращает массив всех администраторов.

function getAllAdmins(users) {
  const adminUsers = [];
  users.forEach((element) => {
    if (element.isAdmin === true) {
      adminUsers.push(element);
    }
  });
  return adminUsers;
}
console.log(getAllAdmins(users));

// Задание 4.
// Напишите функцию first(arr, n), которая возвращает первые n элементов массива. Если n == 0, возвращается пустой массив [], если n == undefined, то возвращается массив с первым элементом.

const f = [1, 2, 3, 4, 5];

function first(arr, n) {
    let newArr = [];
    arr.forEach((element) => {
        if (newArr.length < n) {
            newArr.push(element);  
        }
    });
    if (n == 0) {
        newArr = [];
    }
    else if (n == undefined) {
        newArr = [arr[0]];
    }
    return newArr
}
console.log(first(f, undefined))