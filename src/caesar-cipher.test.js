const caesarCipher = require("./caesar-cipher")

test("obvious use cases", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd")
    expect(caesarCipher("wx", 2)).toBe("yz")
})

test("Case preservation", () => {
    expect(caesarCipher("heLLo", 1)). toBe("ifMMp")
})

test("works with key larger than 26 or less than 0", () => {
    expect(caesarCipher("abc", 28)).toBe("cde")
    expect(caesarCipher("abc", -24)).toBe("cde")
})

test("wrapping from z to a", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc")
})

test("works with numbers and punctuation", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!")
})

