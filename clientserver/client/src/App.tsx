import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  // Состояния для объемов работ
  const [points, setPoints] = useState(0);
  const [lights, setLights] = useState(0);
  const [cable, setCable] = useState(0);
  const [shield, setShield] = useState(0);

  // Состояния для коэффициентов сложности
  const [wallType, setWallType] = useState(1.0);
  const [wireType, setWireType] = useState(1.0);
  const [heightCoeff, setHeightCoeff] = useState(1.0);
  const [stateCoeff, setStateCoeff] = useState(1.0);

  // Итоговые значения
  const [total, setTotal] = useState(0);
  const [totalCoeff, setTotalCoeff] = useState(1.0);

  // Базовые цены из твоего проекта
  const basePrices = {
    point: 450,
    light: 600,
    cable: 180,
    shield: 550
  };

  // Автоматический пересчет при изменении любого параметра
  useEffect(() => {
    const currentCoeff = wallType * wireType * heightCoeff * stateCoeff;
    const subtotal = (points * basePrices.point) + 
                     (lights * basePrices.light) + 
                     (cable * basePrices.cable) + 
                     (shield * basePrices.shield);
    
    setTotal(Math.round(subtotal * currentCoeff));
    setTotalCoeff(currentCoeff);
  }, [points, lights, cable, shield, wallType, wireType, heightCoeff, stateCoeff]);

  // Функция сохранения в базу данных через API шаблона
  const saveToDB = async () => {
    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ points, lights, cable, shield, total, coeff: totalCoeff.toFixed(2) }),
      });

      if (response.ok) {
        alert('Смета успешно сохранена!');
        window.print();
      } else {
        alert('Ошибка сервера при сохранении');
      }
    } catch (error) {
      alert('Нет связи с сервером. Убедись, что npm run server:dev запущен.');
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">⚡ СВЕТ В КАЖДЫЙ ДОМ</div>
        
        <div className="input-group">
          <label>Розетки/Выключатели (шт)</label>
          <input type="number" value={points} onChange={(e) => setPoints(Number(e.target.value))} />
        </div>

        <div className="input-group">
          <label>Точки освещения (шт)</label>
          <input type="number" value={lights} onChange={(e) => setLights(Number(e.target.value))} />
        </div>

        <div className="input-group">
          <label>Метров кабеля (м)</label>
          <input type="number" value={cable} onChange={(e) => setCable(Number(e.target.value))} />
        </div>

        <div className="input-group">
          <label>Сборка щита (модулей)</label>
          <input type="number" value={shield} onChange={(e) => setShield(Number(e.target.value))} />
        </div>

        <button className="print-btn" onClick={saveToDB}>ПЕЧАТЬ И СОХРАНЕНИЕ</button>
      </aside>

      <main className="main-content">
        <div className="card">
          <h2>Параметры сложности (Коэффициенты)</h2>
          <div className="select-grid">
            <div className="calc-input-group">
              <label>Материал стен</label>
              <select value={wallType} onChange={(e) => setWallType(Number(e.target.value))}>
                <option value="1">Гипсокартон (x1.0)</option>
                <option value="1.4">Кирпич (x1.4)</option>
                <option value="1.9">Бетон / Монолит (x1.9)</option>
              </select>
            </div>

            <div className="calc-input-group">
              <label>Тип проводки</label>
              <select value={wireType} onChange={(e) => setWireType(Number(e.target.value))}>
                <option value="1">Скрытая (штроба)</option>
                <option value="0.8">Открытая (кабель-канал)</option>
                <option value="1.3">В гофре по потолку</option>
              </select>
            </div>

            <div className="calc-input-group">
              <label>Высота потолков</label>
              <select value={heightCoeff} onChange={(e) => setHeightCoeff(Number(e.target.value))}>
                <option value="1">До 2.7 м (Стандарт)</option>
                <option value="1.2">2.7 - 3.5 м (+20%)</option>
                <option value="1.5">Свыше 3.5 м (Высотные)</option>
              </select>
            </div>

            <div className="calc-input-group">
              <label>Состояние объекта</label>
              <select value={stateCoeff} onChange={(e) => setStateCoeff(Number(e.target.value))}>
                <option value="1">Пустое помещение</option>
                <option value="1.2">Жилое (с мебелью)</option>
              </select>
            </div>
          </div>

          <div className="result-block">
            <div className="total-label">Итоговая стоимость:</div>
            <div className="total-price">{total.toLocaleString()} ₽</div>
            <div className="coeff-info">Общий коэффициент: {totalCoeff.toFixed(2)}</div>
          </div>
        </div>
      </main>
    </div>
  );
}