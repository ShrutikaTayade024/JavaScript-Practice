//!WAP to check a student grade based on marks using else if (A, B, C, D, failed)


let marks=76;

if(marks>75){
    console.log("A");
}else if(marks>65 && marks<75){
    console.log("B");
}else if(marks>45 && marks<65){
    console.log("C");
}else{
    console.log('Failed');
}


//! WAP  TO DISPLAY THE LARGET OF THREE NUMBER USING ELSE IF

let n3=52   ;
let n1=3;
let n2=6;

if(n1>n2 && n1>n3){
    console.log(n1, 'is greater');
}else if(n2>n1 && n2>n3){
    console.log(n2, " is greater");

}else{
    console.log(n3, 'is greate');
}


//!WAP TO CHECK NO IS POSITIVE , NEGATIVE AND ZEROO

let a=-6;

if(a>=1){
    console.log("positive");
}else if(a<0){
    console.log("negative");
}else if(a==0){
    console.log("zero");
}


//!WAP TO DETERMINE TICKET PRICE BASED ON AGE

let age=46;

if(age<18){
    console.log("price of ticket is ",200);
}else if(age<=18){
    console.log("100");
}else if(age<100 && age>45){
    console.log("price of ticket is ",300);
}else{
    console.log("not valid");
}


//!WAP TO CHECK LOGIN STATUS BASED OF USERNAME AND PASSWORD 

let name='shr';
let pwd=123;

if(name=='shr'&& pwd==123){
    console.log("login success");
}else{
    console.log('login failed');
}


//? Switch Practical


//! WAP TO PRINT DAY BASED ON THE DAY NUMBER USING SWITCH

let day=2;

switch(day){
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("mon");
        break;
    case 3: 
    console.log("tues");
    break;

    case 4:
        console.log("wen");
        break;
        case 5:
            console.log("thurs");
        break;

        case 6:
            console.log("fri");

            break;

            case 7:
                console.log("sat");
                break;
                default:
                    console.log("enter valid number");
}



//! WAP TO PERFORM BASIC ARITHMETIC OPERATION USING SWITC

let choice='mult';

switch(choice){
    case 'subtract':
        console.log(10-5);
 break;

     case 'mult':
        console.log(10*5);

    break;

        case 'add':
            console.log(10+3);
            break;


            default:
                console.log("invalid");

    }


    //!WAPTD MONTH BASED ON NUMBER USING SWITRCH

    let choicee=3;
    switch(choicee){
        case 1:
            console.log("jan");
            break;

            case 2:
            console.log("feb");
            break;
            case 3:
            console.log("mar");
            break;
            case 4:
            console.log("apr");
            break;
            case 5:
            console.log("jun");
            break;

            case 6:
            console.log("jul");
            break;
            case 7:
            console.log("august");
            break;
            case 8:
            console.log("sept");
            break;
            case 9:
            console.log("oct");
            break;
               case 10:
            console.log("nov");
            break;
            case 9:
            console.log("oct");
            break;
        default:
            console.log("Invalid");


    }

     