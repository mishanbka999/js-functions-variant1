const { isPalindrome, countWords, truncate, reverseWords, memoize } = require('../src/functions.js');

test('isPalindrome works', () => {
    expect(isPalindrome('А роза упала на лапу Азора')).toBe(true);
    expect(isPalindrome('hello')).toBe(false);
    expect(isPalindrome('')).toBe(false);
});

test('countWords works', () => {
    const res = countWords('hello hello world');
    expect(res.count).toBe(3);
    expect(res.unique).toBe(2);
    expect(res.mostFrequent).toBe('hello');

    const empty = countWords('');
    expect(empty.count).toBe(0);
    expect(empty.unique).toBe(0);
    expect(empty.mostFrequent).toBe(null);
});

test('truncate works', () => {
    expect(truncate('hello world', 5)).toBe('hello...');
    expect(truncate('short', 10)).toBe('short');
    expect(truncate('', 5)).toBe('');
});

test('reverseWords works', () => {
    expect(reverseWords('hello world')).toBe('world hello');
    expect(reverseWords('  multiple   spaces  ')).toBe('spaces multiple');
    expect(reverseWords('')).toBe('');
});

test('memoize works', () => {
    const fn = memoize((a, b) => a + b);
    expect(fn(2, 3)).toBe(5);
    expect(fn(2, 3)).toBe(5);
});