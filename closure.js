function counter (){
    let count = 0;
    function increment (){
        count++;
        console.log(count);
        
    }
    return increment;
}
let counter1 = counter();
counter1();
counter1();

const  counter2 = counter();
counter2();
counter2();
counter2();
counter1();