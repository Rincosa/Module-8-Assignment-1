
type FormatValueType= string | number | boolean;

const formatValue =(value:FormatValueType):FormatValueType=>{
    if(typeof value === "string"){
        return value.toUpperCase();
    }
    else if(typeof value === "number"){
        return (value*10);
    }else{
        return !value;
    }

}


type GetLengthType = any[] |string;

const getLength = (value: GetLengthType): number=>{
    if(typeof value === "string"){
        return value.length;
    }else if(Array.isArray(value)){
        return value.length;
    }
    return 0;
}


class Person{
    name: string;
    age: number;

    constructor(name:string, age:number){
        this.name = name;
        this.age= age;
    }

    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

type itemType ={
    title : string;
    rating :number;
}

type filterByRatingType= itemType[];

const filterByRating = (value:filterByRatingType)=>{
    const ratingArray= value.filter(item=>item.rating>=4)

    return ratingArray;
}

type filterActiveUsersObjType={
    id: number;
    name: string;
    email:string;
    isActive: boolean;
}

type filterActiveUsersType= filterActiveUsersObjType[];


const filterActiveUsers = (value:filterActiveUsersType):filterActiveUsersType=>{
    const ActiveUser= value.filter(item=> item.isActive===true)
    return ActiveUser;
}

interface Book{
    title: string;
    author:string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (value:Book):void=>{

    console.log(`Title: ${value.title}, Author: ${value.author}, Published: ${value.publishedYear}, Available: ${value.isAvailable?'Yes':'No'}`)
}




type arrayType= string[] | number[];
const getUniqueValues = (array1: arrayType, array2:arrayType)=>{
    const array3=[...array1,...array2];
    const array4= [];

    for(let i=0; i<array3.length; i++){
        let exists= false;

        for (let j = 0; j < array4.length; j++) {
           if(array4[j]===array3[i]){
            exists=true;
            break;
           }  
        }

        if(!exists){
            array4[array4.length]=array3[i];
        }
    }

    return array4;
}


type calculateTotalPriceType={
    name: string;
    price: number;
    quantity: number;
    discount?: number; 
}


const calculateTotalPrice = (value:calculateTotalPriceType[]):number=>{
    
    const totalPrice=value.map(item=>{
        const base = item.price * item.quantity;
    const discountAmount = item.discount
      ? base * (item.discount / 100)
      : 0;

    return base - discountAmount;
    })

    return totalPrice.reduce((sum, val) => sum + val, 0);
}

