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

console.log('--- longestCommonPrefix ---');
console.log(longestCommonPrefix(['flower', 'flow', 'flight']));          // "fl"
console.log(longestCommonPrefix(['цветок', 'поток', 'хлопок']));        // ""  (общего префикса нет)
console.log(longestCommonPrefix(['собака', 'гоночная машина', 'машина'])); // ""