//une fermeture
function f1(){
    let cpt=0;
    function f2(){
        console.log(++cpt)
    }
    return f2;
}
let f=f1();
f();//1
f();//2
f();//3