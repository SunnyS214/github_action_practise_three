const add= require("./app")

const result1= add(2,3)

if (result1 === 5) {

    console.log('test pass')
} else {
    console.log('test failed')
    
}

const result2= add(80,10)
if (result2 === 90) {
    console.log('test pass')
} else {
    console.log('test failed')
    
}
