### 1. are some differences between interfaces and types in TypeScript?
Ans:- 
- Interface শুধু object, class structure define করতে বেশি ব্যবহার হয়।
  Type আরও flexible — object, union, primitive সবকিছু define করতে পারে।

- Interface সহজে extend করা যায় extends ব্যবহার করে।
  Type-ও extend করা যায়, কিন্তু & ব্যবহার করতে হয়।

- Interface বারবার declare করলে merge হয়ে যায়।
  Type বারবার declare করলে error দেয়।

- Class এর সাথে কাজ করতে interface বেশি natural এবং readable।
  Type-ও ব্যবহার করা যায়, কিন্তু interface বেশি standard।

- Union type, primitive type define করা যায় শুধু type দিয়ে।
  Interface দিয়ে union বা primitive define করা যায় না।





### 2. Explain the difference between any, unknown, and never types in TypeScript.
Ans:-

- **any**      — Output যেকোনো কিছু হতে পারে।
                 যেকোনো মান এতে রাখা যায়।
                 Dangerous, কারণ TypeScript safety হারিয়ে যায়

- **unknown**  — অজানা, কিন্তু নিরাপদভাবে ব্যবহার করতে হবে
                 এটি any এর মতো flexible, কিন্তু unsafe অপারেশন করতে দেয় না
                 মান ব্যবহার করার আগে type check করতে হবে
    
- **never**    — না না কখনোই না।
                 এমন টাইপ যার কোনও মান থাকতে পারে না
                 কখনোই কোনো মান থাকবে না — impossible case।
