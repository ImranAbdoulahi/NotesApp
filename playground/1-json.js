const fs = require('fs')
// const book = {
//     title: 'Harry Potter',
//     author:'JK Rowling'
// }

// const bookJSON = JSON.stringify(book)
// fs.writeFileSync('1-json.json', bookJSON)

// const dataBuffer = fs.readFileSync('1-json.json')
// const dataJSON = dataBuffer.toString()
// const data = JSON.parse(dataJSON)
// console.log(data.title)

const dataBuffer = fs.readFileSync('1-json.json')
const dataJSON = dataBuffer.toString()
const user = JSON.parse(dataJSON)

user.name = 'rat'
user.age = '200'

const userJSON = JSON.stringify(user)
fs.writeFileSync('1-json.json', userJSON)