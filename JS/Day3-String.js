//STRING METHODS


var str = 'javascript programming'

console.log(str.length)  //Property

//SLICE - Based on starting index between ending index +1

var str = "javascript programming"

var store = str.slice(0,10)
console.log(store)
console.log(str.slice(11,22))

var store = str.slice(-22, -11)
console.log(store)



//SUBSTRING
var store = str.substring(11,22)
console.log(store)

var store = str.substring(-22, -11)
console.log(store)



//REPLACE

var str = 'java with selenium, javascript with playwright '
console.log(str.replace ('java'), 'type')


//REPLACE ALL
console.log(str.replaceAll ('java', 'type'))





//UPPERCASE
var str ="javascript"
console.log(str.toUpperCase())


//LOWERCASE
var str = 'PLAYWRIGHT'
console.log(str.toLowerCase())



//CONCAT
var str1 ='javascript'
let str2 = 'Programming'
const str3 = 'Language'

console.log((str1 + str2 + str3))
console.log(str3, str2, str1)
console.log(str1.concat(str2,str1)) 


//TRIM
var str = 'Javascript with playwright'

console.log(str.trim())
console.log(str.trimEnd())
console.log(str.trimStart())



//INDEX OF

console.log(str.indexOf('a'))



//LAST INDEX OF
console.log(str.lastIndexOf('z'))

//CHAR AT
console.log(str.charAt(7))

//SPLIT
var str = 'raviteja@gmail.com'
console.log(str.split('a'))


//REPEAT
var str= "javascript =->"
console.log(str.repeat(4))



//BOOLEAN
var str = "javascript with playwright"

//INCLUDES
console.log(str.includes ('with'))

//STARTS WITH
console.log(str.startsWith('j'))

//ENDS WITH
console.log(str.ends('z'))

//SEARCH 
console.log(str)




