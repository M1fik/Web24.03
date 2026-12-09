function longestCommonPrefix(strs) {
  if (strs.length === 0) return '';

  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix.length < 2) return '';
    }
  }

  return prefix;
}

// Вариант по примерам: общий суффикс
// Работает так же, но строки предварительно переворачиваются.
function longestCommonSuffix(strs) {
  if (strs.length === 0) return '';

  const reversed = strs.map(s => s.split('').reverse().join(''));
  const suffixRev = longestCommonPrefix(reversed);
  return suffixRev.split('').reverse().join('');
}


// По тексту задания (prefix)
console.log('--- longestCommonPrefix ---');
console.log(longestCommonPrefix(['flower', 'flow', 'flight']));          // "fl"
console.log(longestCommonPrefix(['цветок', 'поток', 'хлопок']));        // ""  (общего префикса нет)
console.log(longestCommonPrefix(['собака', 'гоночная машина', 'машина'])); // ""

// По примерам (suffix)
console.log('--- longestCommonSuffix ---');
console.log(longestCommonSuffix(['цветок', 'поток', 'хлопок']));        // "ок"
console.log(longestCommonSuffix(['собака', 'гоночная машина', 'машина'])); // ""