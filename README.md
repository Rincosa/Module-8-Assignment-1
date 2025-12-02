1. What are some differences between interfaces and types in TypeScript?

Answer:

A. Interface দিয়ে primitive টাইপ নির্ধারণ করা যায় না, কিন্তু types দিয়ে সহজেই নির্ধারণ করা যায়।
B. কোনো অবজেক্টকে extend করতে হলে interface ব্যবহার করা যায়।
C. ফাংশন এবং অ্যারে টাইপ করার ক্ষেত্রে interface ব্যবহার কঠিন হওয়ায় types ব্যবহার করাই উত্তম।

5. Provide an example of using union and intersection types in TypeScript.

Answer:

A. Union-এর উদাহরণ

type PaymentStatus= 'paid' | 'pending';

const getMessage= (status: PaymentStatus)=>{
    if(status==='paid'){
        return 'Payment Complete';
    }
    else if(status==='pending'){
        return 'Payment Pending';
    }
    else{
        return 'Invalid Status';
    }
}

console.log(getMessage('paid'));

B. Intersection -এর উদাহরণ

type Book={
    title: string,
    author: string,
}

type Publication={
    publisher: string,
    year: number,
}

type BookPublication= Book & Publication;

const myBook: BookPublication={
    title:'The Rose',
    author: 'John',
    publisher: 'Panjree',
    year: 2025
}