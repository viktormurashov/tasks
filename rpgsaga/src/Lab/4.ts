// Функция для расчета значения Y
export function calculateY(x: number, a: number, b: number): number {
    // Условие из задания: x < 5 и x >= 5
    if (x < 5) {
        // Первая формула: y = lg^2(a^2 + x) / (a + x)^2
        const numerator = Math.pow(Math.log10(Math.pow(a, 2) + x), 2);
        const denominator = Math.pow(a + x, 2);
        return numerator / denominator;
    } else {
        // Вторая формула: y = (a + bx)^3.5 / (1.8 + cos^3(ax))
        const numerator = Math.pow(a + (b * x), 3.5);
        const denominator = 1.8 + Math.pow(Math.cos(a * x), 3);
        return numerator / denominator;
    }
}

function main(): void {
    // Входные данные из таблицы
    const a = -2.5;
    const b = 3.4;

    // --- Задача А: Использование цикла for для табулирования ---
    const xStart = 3.5;
    const xEnd = 6.5;
    const dx = 0.6;

    console.log("=== Задача А: Табулирование функции ===");
    console.log(`| ${"x".padEnd(10)} | ${"y".padEnd(15)} |`);
    console.log("|------------|-----------------|");

    // Замена цикла for из Go с шагом dx и микро-погрешностью
    for (let x = xStart; x <= xEnd + 0.0001; x += dx) {
        const y = calculateY(x, a, b);
        console.log(`| ${x.toFixed(1).padEnd(10)} | ${y.toFixed(6).padEnd(15)} |`);
    }

    // --- Задача B: Использование массива и цикла аналога range ---
    const xValues: number[] = [2.89, 3.54, 5.21, 6.28, 3.48];

    console.log("\n=== Задача B: Расчет по массиву значений ===");
    console.log(`| ${"Аргумент".padEnd(10)} | ${"Результат".padEnd(15)} |`);
    console.log("|------------|-----------------|");

    // Перебираем элементы массива, получая индекс и значение через .entries()
    for (const [i, x] of xValues.entries()) {
        const y = calculateY(x, a, b);
        const argLabel = `X${i + 1}`;
        console.log(`| ${argLabel.padEnd(10)} | ${y.toFixed(6).padEnd(15)} |`);
    }
}

// Запускаем главную функцию
main();