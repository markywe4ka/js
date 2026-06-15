"use strict";

/**
 * Лабораторная работа: анализ транзакций.
 *
 * Консольное приложение (Node.js) для обработки и анализа массива транзакций
 * с помощью методов массивов и пользовательских функций.
 *
 * Запуск:  node main.js
 *
 * Соглашение по типам:
 *   transaction_type ∈ { "debit", "credit" }   — направление операции
 *   card_type        ∈ { "credit", "debit" }   — тип карты
 *   transaction_date — строка в ISO-формате "YYYY-MM-DD" (лексикографически
 *                      сравнима как обычная строка).
 */

// ─────────────────────────────────────────────────────────────────────────────
// Шаг 1. Массив транзакций
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @typedef {Object} Transaction
 * @property {string} transaction_id          Уникальный идентификатор транзакции.
 * @property {string} transaction_date        Дата транзакции в формате "YYYY-MM-DD".
 * @property {number} transaction_amount       Сумма транзакции.
 * @property {("debit"|"credit")} transaction_type  Тип транзакции (расход/приход).
 * @property {string} transaction_description  Описание транзакции.
 * @property {string} merchant_name            Название магазина или сервиса.
 * @property {("credit"|"debit")} card_type    Тип карты (кредитная/дебетовая).
 */

/** @type {Transaction[]} */
const transactions = [
  {
    transaction_id: "1",
    transaction_date: "2019-01-01",
    transaction_amount: 100.0,
    transaction_type: "debit",
    transaction_description: "Покупка продуктов",
    merchant_name: "SuperMart",
    card_type: "credit",
  },
  {
    transaction_id: "2",
    transaction_date: "2019-01-15",
    transaction_amount: 50.5,
    transaction_type: "credit",
    transaction_description: "Возврат средств",
    merchant_name: "OnlineStore",
    card_type: "debit",
  },
  {
    transaction_id: "3",
    transaction_date: "2019-02-20",
    transaction_amount: 75.25,
    transaction_type: "debit",
    transaction_description: "Оплата подписки",
    merchant_name: "StreamingService",
    card_type: "credit",
  },
  {
    transaction_id: "4",
    transaction_date: "2019-02-28",
    transaction_amount: 200.0,
    transaction_type: "debit",
    transaction_description: "Бронирование отеля",
    merchant_name: "TravelAgency",
    card_type: "credit",
  },
  {
    transaction_id: "5",
    transaction_date: "2019-03-10",
    transaction_amount: 300.75,
    transaction_type: "credit",
    transaction_description: "Зарплата",
    merchant_name: "Employer",
    card_type: "debit",
  },
  {
    transaction_id: "6",
    transaction_date: "2019-03-25",
    transaction_amount: 120.0,
    transaction_type: "debit",
    transaction_description: "Покупка одежды",
    merchant_name: "FashionStore",
    card_type: "credit",
  },
  {
    transaction_id: "7",
    transaction_date: "2019-04-05",
    transaction_amount: 60.0,
    transaction_type: "debit",
    transaction_description: "Заправка авто",
    merchant_name: "GasStation",
    card_type: "debit",
  },
  {
    transaction_id: "8",
    transaction_date: "2019-04-18",
    transaction_amount: 45.99,
    transaction_type: "debit",
    transaction_description: "Кофейня",
    merchant_name: "CoffeeShop",
    card_type: "credit",
  },
  {
    transaction_id: "9",
    transaction_date: "2019-05-02",
    transaction_amount: 500.0,
    transaction_type: "credit",
    transaction_description: "Перевод от друга",
    merchant_name: "FriendTransfer",
    card_type: "debit",
  },
  {
    transaction_id: "10",
    transaction_date: "2019-05-22",
    transaction_amount: 89.9,
    transaction_type: "debit",
    transaction_description: "Книги",
    merchant_name: "BookStore",
    card_type: "credit",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Вспомогательные функции
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Извлекает номер месяца (1–12) из строки даты формата "YYYY-MM-DD".
 *
 * @param {string} dateStr Дата в формате "YYYY-MM-DD".
 * @returns {number} Номер месяца от 1 до 12.
 */
function getMonthNumber(dateStr) {
  return Number(dateStr.slice(5, 7));
}

// ─────────────────────────────────────────────────────────────────────────────
// Шаг 2. Функции анализа
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Возвращает массив уникальных типов транзакций.
 * Использует Set() для удаления дубликатов.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {string[]} Массив уникальных значений transaction_type.
 */
function getUniqueTransactionTypes(transactions) {
  const types = transactions.map((t) => t.transaction_type);
  return [...new Set(types)];
}

/**
 * Вычисляет сумму всех транзакций.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {number} Суммарная величина transaction_amount по всем транзакциям.
 */
function calculateTotalAmount(transactions) {
  return transactions.reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Вычисляет общую сумму транзакций за указанный год, месяц и/или день.
 * Любой из параметров year, month, day необязателен: если он не передан
 * (undefined), фильтрация по нему не выполняется. [extra]
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {number} [year]  Год (например, 2019).
 * @param {number} [month] Номер месяца (1–12).
 * @param {number} [day]   День месяца (1–31).
 * @returns {number} Сумма transaction_amount для подходящих транзакций.
 */
function calculateTotalAmountByDate(transactions, year, month, day) {
  return transactions
    .filter((t) => {
      const date = new Date(t.transaction_date);
      if (year !== undefined && date.getFullYear() !== year) return false;
      if (month !== undefined && date.getMonth() + 1 !== month) return false;
      if (day !== undefined && date.getDate() !== day) return false;
      return true;
    })
    .reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Возвращает транзакции указанного типа.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {("debit"|"credit")} type Тип транзакции.
 * @returns {Transaction[]} Транзакции с совпадающим transaction_type.
 */
function getTransactionByType(transactions, type) {
  return transactions.filter((t) => t.transaction_type === type);
}

/**
 * Возвращает транзакции, проведённые в диапазоне дат [startDate, endDate]
 * включительно. Сравнение строковых ISO-дат корректно лексикографически.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {string} startDate Начальная дата "YYYY-MM-DD".
 * @param {string} endDate   Конечная дата "YYYY-MM-DD".
 * @returns {Transaction[]} Транзакции внутри диапазона.
 */
function getTransactionsInDateRange(transactions, startDate, endDate) {
  return transactions.filter(
    (t) => t.transaction_date >= startDate && t.transaction_date <= endDate
  );
}

/**
 * Возвращает транзакции, совершённые у указанного продавца.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {string} merchantName Название магазина или сервиса.
 * @returns {Transaction[]} Транзакции с совпадающим merchant_name.
 */
function getTransactionsByMerchant(transactions, merchantName) {
  return transactions.filter((t) => t.merchant_name === merchantName);
}

/**
 * Возвращает среднее значение суммы транзакций.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {number} Среднее арифметическое сумм; 0 для пустого массива.
 */
function calculateAverageTransactionAmount(transactions) {
  if (transactions.length === 0) return 0;
  return calculateTotalAmount(transactions) / transactions.length;
}

/**
 * Возвращает транзакции с суммой в диапазоне [minAmount, maxAmount]
 * включительно.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {number} minAmount Минимальная сумма.
 * @param {number} maxAmount Максимальная сумма.
 * @returns {Transaction[]} Транзакции, попавшие в диапазон.
 */
function getTransactionsByAmountRange(transactions, minAmount, maxAmount) {
  return transactions.filter(
    (t) =>
      t.transaction_amount >= minAmount && t.transaction_amount <= maxAmount
  );
}

/**
 * Вычисляет общую сумму дебетовых (debit) транзакций.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {number} Сумма transaction_amount по дебетовым транзакциям.
 */
function calculateTotalDebitAmount(transactions) {
  return calculateTotalAmount(getTransactionByType(transactions, "debit"));
}

/**
 * Возвращает номер месяца (1–12), в котором было больше всего транзакций.
 * Подсчёт ведётся по номеру месяца независимо от года.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {(number|null)} Номер месяца с максимумом транзакций; null для пустого массива.
 */
function findMostTransactionsMonth(transactions) {
  if (transactions.length === 0) return null;

  /** @type {Record<number, number>} */
  const counts = {};
  for (const t of transactions) {
    const month = getMonthNumber(t.transaction_date);
    counts[month] = (counts[month] || 0) + 1;
  }

  let bestMonth = null;
  let bestCount = -1;
  for (const month in counts) {
    if (counts[month] > bestCount) {
      bestCount = counts[month];
      bestMonth = Number(month);
    }
  }
  return bestMonth;
}

/**
 * Возвращает номер месяца (1–12), в котором было больше всего дебетовых
 * (debit) транзакций.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {(number|null)} Номер месяца с максимумом дебетовых транзакций; null если их нет.
 */
function findMostDebitTransactionMonth(transactions) {
  const debit = getTransactionByType(transactions, "debit");
  return findMostTransactionsMonth(debit);
}

/**
 * Определяет, каких транзакций больше — дебетовых или кредитовых.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {("debit"|"credit"|"equal")}
 *   "debit"  — дебетовых больше;
 *   "credit" — кредитовых больше;
 *   "equal"  — поровну.
 */
function mostTransactionTypes(transactions) {
  const debitCount = getTransactionByType(transactions, "debit").length;
  const creditCount = getTransactionByType(transactions, "credit").length;

  if (debitCount > creditCount) return "debit";
  if (creditCount > debitCount) return "credit";
  return "equal";
}

/**
 * Возвращает транзакции, совершённые строго до указанной даты.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {string} date Граничная дата "YYYY-MM-DD" (не включается).
 * @returns {Transaction[]} Транзакции с датой меньше указанной.
 */
function getTransactionsBeforeDate(transactions, date) {
  return transactions.filter((t) => t.transaction_date < date);
}

/**
 * Находит транзакцию по её уникальному идентификатору.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @param {string} id Идентификатор транзакции.
 * @returns {(Transaction|undefined)} Найденная транзакция или undefined.
 */
function findTransactionById(transactions, id) {
  return transactions.find((t) => t.transaction_id === id);
}

/**
 * Возвращает новый массив, содержащий только описания транзакций.
 *
 * @param {Transaction[]} transactions Массив транзакций.
 * @returns {string[]} Массив значений transaction_description.
 */
function mapTransactionDescriptions(transactions) {
  return transactions.map((t) => t.transaction_description);
}

// ─────────────────────────────────────────────────────────────────────────────
// Шаг 3. Тестирование функций
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Прогоняет все функции анализа на заданном наборе данных и печатает
 * результаты в консоль.
 *
 * @param {string} label Заголовок набора данных.
 * @param {Transaction[]} data Массив транзакций для тестирования.
 * @returns {void}
 */
function runTests(label, data) {
  console.log("\n" + "=".repeat(70));
  console.log(`НАБОР ДАННЫХ: ${label} (транзакций: ${data.length})`);
  console.log("=".repeat(70));

  console.log("\n1) Уникальные типы транзакций:");
  console.log(getUniqueTransactionTypes(data));

  console.log("\n2) Общая сумма всех транзакций:");
  console.log(calculateTotalAmount(data));

  console.log("\n3) Сумма за 2019 год:");
  console.log(calculateTotalAmountByDate(data, 2019));
  console.log("   Сумма за февраль 2019:");
  console.log(calculateTotalAmountByDate(data, 2019, 2));
  console.log("   Сумма за 2019-01-01 (только день, без года/месяца):");
  console.log(calculateTotalAmountByDate(data, undefined, undefined, 1));

  console.log("\n4) Дебетовые транзакции (debit):");
  console.log(getTransactionByType(data, "debit").map((t) => t.transaction_id));

  console.log("\n5) Транзакции в диапазоне 2019-02-01 … 2019-03-31:");
  console.log(
    getTransactionsInDateRange(data, "2019-02-01", "2019-03-31").map(
      (t) => t.transaction_id
    )
  );

  console.log("\n6) Транзакции продавца 'SuperMart':");
  console.log(getTransactionsByMerchant(data, "SuperMart"));

  console.log("\n7) Средняя сумма транзакции:");
  console.log(calculateAverageTransactionAmount(data));

  console.log("\n8) Транзакции с суммой от 50 до 150:");
  console.log(
    getTransactionsByAmountRange(data, 50, 150).map((t) => ({
      id: t.transaction_id,
      amount: t.transaction_amount,
    }))
  );

  console.log("\n9) Общая сумма дебетовых транзакций:");
  console.log(calculateTotalDebitAmount(data));

  console.log("\n10) Месяц с наибольшим числом транзакций:");
  console.log(findMostTransactionsMonth(data));

  console.log("\n11) Месяц с наибольшим числом дебетовых транзакций:");
  console.log(findMostDebitTransactionMonth(data));

  console.log("\n12) Каких транзакций больше:");
  console.log(mostTransactionTypes(data));

  console.log("\n13) Транзакции до 2019-03-01:");
  console.log(
    getTransactionsBeforeDate(data, "2019-03-01").map((t) => t.transaction_id)
  );

  console.log("\n14) Поиск транзакции по id = '5':");
  console.log(findTransactionById(data, "5"));

  console.log("\n15) Описания всех транзакций:");
  console.log(mapTransactionDescriptions(data));
}

// Основной набор данных
runTests("Основной набор", transactions);

// [extra] Пустой массив транзакций
runTests("Пустой массив", []);

// [extra] Массив из одной транзакции
runTests("Одна транзакция", [transactions[0]]);

// Экспорт для возможного переиспользования (Node.js CommonJS)
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    transactions,
    getUniqueTransactionTypes,
    calculateTotalAmount,
    calculateTotalAmountByDate,
    getTransactionByType,
    getTransactionsInDateRange,
    getTransactionsByMerchant,
    calculateAverageTransactionAmount,
    getTransactionsByAmountRange,
    calculateTotalDebitAmount,
    findMostTransactionsMonth,
    findMostDebitTransactionMonth,
    mostTransactionTypes,
    getTransactionsBeforeDate,
    findTransactionById,
    mapTransactionDescriptions,
  };
}
