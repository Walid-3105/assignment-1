function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
}





function getLength(value: string | any[]): number {
  if (Array.isArray(value)) {
    return value.length;
  } else {
    return value.length;
  }
}





class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}





interface Item {
  title: string;
  rating: number;
}
function filterByRating(items: Item[]): Item[] {
  return items.filter((item) => item.rating >= 4 && item.rating < 6);
}





interface Item {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

function filterActiveUsers(items: Item[]): Item[] {
  return items.filter((item) => item.isActive === true);
}





interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(books: Book): void {
  const available = books.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${books.title}, Author: ${books.author}, Published: ${books.publishedYear}, Available: ${available}`
  );
}






const getUniqueValues = <T>(arr1: T[], arr2: T[]): T[] => {
  const result: T[] = [];
  let index = 0;

  function exists(value: T): boolean {
    for (let i = 0; i < index; i++) {
      if (result[i] === value) {
        return true;
      }
    }
    return false;
  }

  for (let i = 0; i < arr1.length; i++) {
    const val = arr1[i]!;
    if (!exists(val)) {
      result[index] = val;
      index++;
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    const val = arr2[i]!;
    if (!exists(val)) {
      result[index] = val;
      index++;
    }
  }

  return result;
};





interface Products {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

const calculateTotalPrice = (product: Products[]): number => {
  return product.reduce((total, product) => {
    const discount = product.discount ?? 0;

    const discountPrice = product.price - (product.price * discount) / 100;

    return total + discountPrice * product.quantity;
  }, 0);
};


