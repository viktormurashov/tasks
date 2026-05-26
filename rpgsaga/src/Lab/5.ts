// Описание класса Computer
export class Computer {
    public brand: string;
    // В TypeScript свойства можно объявить прямо внутри класса
    public model: string;
    private hddSpace: number; // Делаем приватным, чтобы доступ был только через геттер/сеттер

    // Метод-конструктор (аналог NewComputer в Go)
    constructor(brand: string, model: string, hdd: number) {
        this.brand = brand;
        this.model = model;
        this.hddSpace = hdd;
    }

    // Метод (геттер) для получения объема диска
    public getHDD(): number {
        return this.hddSpace;
    }

    // Метод (сеттер) для установки нового объема диска
    public setHDD(newSpace: number): void {
        if (newSpace > 0) {
            this.hddSpace = newSpace;
        } else {
            console.log("Ошибка: объем диска должен быть положительным");
        }
    }

    // Полезный метод для вывода информации
    public printInfo(): void {
        console.log(`Компьютер: ${this.brand} ${this.model}, Диск: ${this.hddSpace} ГБ`);
    }
}

function main(): void {
    // Используем конструктор для создания объекта (в TS нужен оператор new)
    const myComp = new Computer("Asus", "ROG", 512);

    // Выводим начальную информацию
    console.log("Начальные данные:");
    myComp.printInfo();

    // Используем сеттер, чтобы изменить объем диска
    console.log("\nОбновляем объем диска...");
    myComp.setHDD(1024);

    // Используем геттер, чтобы получить значение и вывести его
    const currentHDD = myComp.getHDD();
    console.log(`Новый объем диска через геттер: ${currentHDD} ГБ`);

    // Финальный вывод
    myComp.printInfo();
}

// Запуск программы
main();