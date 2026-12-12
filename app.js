/* 
Задача написать 2 функции:

шифратор пароля crypto - функция принимает пароль, разбивает по символам, меняет местами какие-то буквы по заданному алгоритму и возвращает строку.
проверка пароля check - принимает зашифрованный пароль и второй пароль. Воспроизводит алгоритм назад на зашифрованном пароле и возвращает true, если он совпадает со втором паролем и false, если нет.

Пример:
crypto(‘password’) -> ssapdorw
check(‘ssapdorw’, ‘password’) -> true
check(‘ssapdorw’, ‘wrong’) -> false
*/
function crypto(password) {
  // Проверка на пустую строку или строку из 1-2х символов
  if (typeof password !== "string" || password.length <= 2) {
    return false;
  }
  // Шаг 1. Превращаем password из строки в массив символов
  const charsArray = [...password];

  // Шаг 2: меняем местами первый (0) и последний (length - 1) элементы
  [charsArray[0], charsArray[charsArray.length - 1]] = [
    charsArray[charsArray.length - 1],
    charsArray[0],
  ];

  // Шаг 3: циклом меняем местами соседние пары (0 и 1, 2 и 3...)
  for (let i = 0; i < charsArray.length - 1; i += 2) {
    [charsArray[i], charsArray[i + 1]] = [charsArray[i + 1], charsArray[i]];
  }

  // Шаг 4: переворачиваем массив
  charsArray.reverse();

  // Шаг 5. Собираем обратно в строку
  return charsArray.join("");
}

// Функция проверки расшифровки
function check(cryptedPassword, originalPassword) {
  if (typeof cryptedPassword !== "string" || cryptedPassword.length <= 2) {
    return false;
  }
  const charsArray = [...cryptedPassword];

  // Выполняем шаги в ОБРАТНОМ порядке:

  // Обратный шаг 3: переворачиваем массив обратно
  charsArray.reverse();

  // Обратный шаг 2: меняем соседние пары обратно
  for (let i = 0; i < charsArray.length - 1; i += 2) {
    [charsArray[i], charsArray[i + 1]] = [charsArray[i + 1], charsArray[i]];
  }

  // Обратный шаг 1: возвращаем первый и последний элементы на свои места
  [charsArray[0], charsArray[charsArray.length - 1]] = [
    charsArray[charsArray.length - 1],
    charsArray[0],
  ];

  const decrypted = charsArray.join("");

  return decrypted === originalPassword;
}

// Проверка работы шифрования и расшифровки пароля:
const password1 = "1q2w3e4r";
const password2 = "password";
const password3 = "";
const password4 = 22;

let crypted1 = crypto(password1);
console.log(crypted1);

let crypted2 = crypto(password2);
console.log(crypted2);

let crypted3 = crypto(password3);
console.log(crypted3);

let crypted4 = crypto(password4);
console.log(crypted4);

console.log(check(crypted1, password1));
console.log(check(crypted2, password2));
console.log(check(crypted1, password2));
console.log(check(crypted4, password4));