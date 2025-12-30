// =========== ЧИСЛА (задача 3) ===========
// Умножение чисел
function multiply(a, b) {
    return a * b;
}

// =========== СТРОКИ (задача 4) ===========
// Удвоение строки
function repeatTwice(str) {
    return str + str;
}

// =========== БУЛЕВЫ ЗНАЧЕНИЯ (задача 1) ===========
// Логическое "И НЕ"
function andNot(a, b) {
    return a && !b;
}

// =========== ОБЪЕКТЫ (задача 5) ===========
// Проверка значения свойства
function isValueEqual(obj, key, value) {
    return obj[key] === value;
}

// =========== МАССИВЫ (задача 1) ===========
// Создание массива из чисел
function createArray(start, end) {
    const array = [];
    for (let i = start; i <= end; i++) {
        array.push(i);
    }
    return array;
}

// =========== forEach (задача 4) ===========
// Подсчёт количества отрицательных чисел
function countNegatives(array) {
    let count = 0;
    array.forEach((num) => {
        if (num < 0) count++;
    });
    return count;
}

// =========== map (задача 2) ===========
// Удвоение элементов массива
function doubleElements(array) {
    return array.map((item) => item * 2);
}

// Экспорт
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        multiply,
        repeatTwice,
        andNot,
        isValueEqual,
        createArray,
        countNegatives,
        doubleElements
    };
}