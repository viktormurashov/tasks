class Animal {
    age: number;
    color: string;
    weight: number;
    constructor(age: number, color: string, weight: number) {
        this.age = age;
        this.color = color;
        this.weight = weight;
    }
    getAge(): number {
        return this.age;
    }
    setAge(newAge: number): void {
        this.age = newAge;
    }
    describe(): void {
        console.log(`Животное ${this.color} цвета, ${this.age} месяцев, весит ${this.weight} грамм.`);
    }
}

class Mouse extends Animal {
    favoriteFood: string;
    constructor(age: number, color: string, weight: number, favoriteFood: string = 'сыр') {
        super(age, color, weight);
        this.favoriteFood = favoriteFood;
    }
    describe(): void {
        console.log(`Мышка ${this.color} цвета, ${this.age} месяцев, весит ${this.weight} грамм.`);
    }
    eat(): void {
        console.log(`Мышка грызет свой любимый ${this.favoriteFood}.`);
    }
}

const main = () => {
    const mouse1 = new Mouse(3, "серый", 25); 
    console.log("Первая мышка:");
    mouse1.describe();
    
    console.log("\nМышка хочет перекусить:");
    mouse1.eat(); 

    const mouse2 = new Mouse(1, "белый", 18, "горох"); 
    console.log("\n\nВторая мышка:");
    mouse2.describe();
    
    console.log("\nВторая мышка тоже хочет есть:");
    mouse2.eat(); 
};

main();