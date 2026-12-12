/* 
Задача написать 2 функции:

шифратор пароля crypto - функция принимает пароль, разбивает по символам, меняет местами какие-то буквы по заданному алгоритму и возвращает строку.
проверка пароля check - принимает зашифрованный пароль и второй пароль. Воспроизводит алгоритм назад на зашифрованном пароле и возвращает true, если он совпадает со втором паролем и false, если нет.

Пример:
crypto(‘password’) -> ssapdorw
check(‘ssapdorw’, ‘password’) -> true
check(‘ssapdorw’, ‘wrong’) -> false
*/

const password = "1q2w3e4r";

function crypto(password) {
  if (password.length <= 2) {
    return console.log("Пароль слишком короткий");
  }
  // 1. Превращаем password из строки в массив символов
  const charsAray = [...password];
  console.log(charsAray);
}

crypto(password);
