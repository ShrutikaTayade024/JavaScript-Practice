//generator function is a function that can be exited and later re-entered. Its context (variable bindings) will be saved across re-entrances.

function * generate(){
    yield 1;
    yield 2;
    yield 3;
    yield 4;
}

let data=generate();
console.log(data.next().value);
console.log(data.next().value);
console.log(data.next().value);
console.log(data.next().value);
console.log(data.next().value);
 

//generator function that generate id

function* idGenerator(){
    let id=1;
    while(true){
        yield id;
        id++;
    }
}

let gen=idGenerator();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);