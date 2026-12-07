function caesarCipher (str, key) {
    if (typeof str !== "string" || typeof key !== "number") return
    const abc = "abcdefghijklmnopqrstuvwxyz"
    const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let cipheredStr = ""
    for (let i = 0; i < str.length; i++){
        let initialIndex = abc.indexOf(str[i])
        let isUpperCase
        if (initialIndex === -1) {
            initialIndex = ABC.indexOf(str[i])
            isUpperCase = true
        }
        if (initialIndex === -1) {
            cipheredStr += str[i]
        } else {
            const newIndex = (initialIndex + key) % abc.length
            if (isUpperCase) cipheredStr += ABC.at(newIndex)
            else cipheredStr += abc.at(newIndex)
        }

    }
    return cipheredStr
}

module.exports = caesarCipher