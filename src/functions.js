/**
 * Utility functions for string processing
 * CommonJS version for Jest
 */

/**
 * Перевіряє чи рядок є паліндромом
 * Ігнорує регістр, пробіли та розділові знаки
 * 
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str = '') {
    if (typeof str !== 'string') return false;

    const clean = str
        .toLowerCase()
        .replace(/[^a-z0-9а-яіїєґ]/gi, '');

    if (!clean) return false;

    return clean === [...clean].reverse().join('');
}

/**
 * Аналізує рядок:
 * - кількість слів
 * - кількість унікальних слів
 * - найчастіше слово
 * 
 * @param {string} str
 * @returns {{count: number, unique: number, mostFrequent: string|null}}
 */
function countWords(str = '') {
    if (typeof str !== 'string' || !str.trim()) {
        return { count: 0, unique: 0, mostFrequent: null };
    }

    const words = str.toLowerCase().match(/\b[\wа-яіїєґ']+\b/gi) || [];

    if (words.length === 0) {
        return { count: 0, unique: 0, mostFrequent: null };
    }

    const map = new Map();

    for (const word of words) {
        map.set(word, (map.get(word) || 0) + 1);
    }

    let mostFrequent = null;
    let max = 0;

    for (const [word, count] of map.entries()) {
        if (count > max) {
            max = count;
            mostFrequent = word;
        }
    }

    return {
        count: words.length,
        unique: map.size,
        mostFrequent
    };
}

/**
 * Обрізає рядок до максимальної довжини
 * 
 * @param {string} str
 * @param {number} max
 * @param {string} suffix
 * @returns {string}
 */
function truncate(str = '', max = 0, suffix = '...') {
    if (typeof str !== 'string') return '';
    if (typeof max !== 'number' || max <= 0) return '';
    if (typeof suffix !== 'string') suffix = '...';

    if (str.length <= max) return str;

    return str.slice(0, max) + suffix;
}

/**
 * Перевертає порядок слів у рядку
 * 
 * @param {string} str
 * @returns {string}
 */
function reverseWords(str = '') {
    if (typeof str !== 'string') return '';

    return str
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .reverse()
        .join(' ');
}

/**
 * Функція вищого порядку для кешування результатів
 * 
 * @param {Function} fn
 * @returns {Function}
 */
function memoize(fn) {
    if (typeof fn !== 'function') {
        throw new TypeError('Argument must be a function');
    }

    const cache = new Map();

    return (...args) => {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            return cache.get(key);
        }

        const result = fn(...args);
        cache.set(key, result);

        return result;
    };
}

module.exports = { isPalindrome, countWords, truncate, reverseWords, memoize };