// LeetCode 14: Longest Common Prefix
/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
    if (strs.length === 0) return "";

    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        // Shorten the prefix until the current word starts with it
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
            if (prefix === "") return "";
        }
    }

    return prefix;
};

// Example 1
console.log(longestCommonPrefix(["flower", "flow", "flight"])); // "fl"

// Example 2
console.log(longestCommonPrefix(["dog", "racecar", "car"])); // ""
