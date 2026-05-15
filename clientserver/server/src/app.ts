import express, { type Request, type Response } from "express";
import fs from "fs"; // Модуль для работы с файлами

export function createApp() {
  const app = express();
  app.use(express.json());

app.post("/api/estimate", (req: Request, res: Response) => {
  const newData = req.body;
  const filePath = "estimates.json";

  try {
    let estimates = [];

    // 1. Проверяем, существует ли файл, и читаем его
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      // Если файл не пустой, парсим его содержимое в массив
      estimates = fileContent ? JSON.parse(fileContent) : [];
    }

    // 2. Добавляем новую смету в массив и ставим дату для порядка
    estimates.push({
      ...newData,
      id: Date.now(), // Уникальный номер сметы
      createdAt: new Date().toLocaleString() // Дата создания
    });

    // 3. Перезаписываем файл красивым JSON (с отступами в 2 пробела)
    fs.writeFileSync(filePath, JSON.stringify(estimates, null, 2), "utf-8");

    console.log("=== Смета добавлена в общий список ===");
    res.status(200).json({ status: "success", message: "Сохранено в базу-файл" });
  } catch (error) {
    console.error("Ошибка при работе с JSON-файлом:", error);
    res.status(500).json({ status: "error" });
  }
});

  return app;
}