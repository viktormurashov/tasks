class Mouse {
    age: number;          // Возраст 
    color: string;        // Цвет
    weight: number;       // Вес 
    constructor(age: number, color: string, weight: number) {
        this.age = age;
        this.color = color;
        this.weight = weight;
    }
    getAge(): number {
        return this.age;
    }
    setAge(newAge: number) {
        this.age = newAge;
    }
    describe() {
        console.log(`Мышка ${this.color} цвета, ${this.age} месяцев, ${this.weight} грамм.`);
    }
}
const main = () => {
    const mouse1 = new Mouse(3, "серый", 25);
    console.log("Первая мышка:");
    mouse1.describe();
    mouse1.setAge(5);
    console.log("\nПосле изменения возраста:");
    mouse1.describe();
    const mouse2 = new Mouse(1, "белый", 18);
    console.log("\nВторая мышка:");
    mouse2.describe();
};
main();