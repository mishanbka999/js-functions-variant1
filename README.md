# JS Functions Utility — Варіант 1

## Опис
Набір утилітних функцій для роботи з рядками на JavaScript.  
Мета: опанувати функції, arrow functions, параметри за замовчуванням, чисті функції та кешування результатів.

## Функції

### 1. isPalindrome(str)
Перевіряє, чи рядок є паліндромом (ігнорує пробіли, регістр та розділові знаки).

**Приклади:**
```
const { isPalindrome } = require('./src/functions');

console.log(isPalindrome('А роза упала на лапу Азора')); // true
console.log(isPalindrome('hello')); // false
console.log(isPalindrome('')); // false
```
### 2. countWords(str)
Аналізує рядок і повертає:

count — загальна кількість слів
unique — кількість унікальних слів
mostFrequent — найчастіше слово

**Приклади:**
const { countWords } = require('./src/functions');

console.log(countWords('hello hello world'));
// { count: 3, unique: 2, mostFrequent: 'hello' }

console.log(countWords('')); 
// { count: 0, unique: 0, mostFrequent: null }

### 3. truncate(str, max, suffix = '...')
Обрізає рядок до довжини max і додає suffix (за замовчуванням '...').
**Приклади:**
const { truncate } = require('./src/functions');

console.log(truncate('hello world', 5)); // hello...
console.log(truncate('short', 10)); // short
console.log(truncate('', 5)); // ''

### 4. reverseWords(str)
Перевертає порядок слів у рядку
**Приклади:**
const { reverseWords } = require('./src/functions');

console.log(reverseWords('hello world')); // world hello
console.log(reverseWords('  multiple   spaces  ')); // spaces multiple
console.log(reverseWords('')); // ''

### 5. memoize(fn)
Функція вищого порядку для кешування результатів іншої функції.
Приймає функцію fn і повертає нову функцію, яка кешує виклики.
**Приклади:**
const { memoize } = require('./src/functions');

const slowAdd = (a, b) => {
    console.log('calculating...');
    return a + b;
};

const fastAdd = memoize(slowAdd);

console.log(fastAdd(2, 3)); // "calculating..." 5
console.log(fastAdd(2, 3)); // 5 (виконання не повторюється)
console.log(fastAdd(4, 5)); // "calculating..." 9







