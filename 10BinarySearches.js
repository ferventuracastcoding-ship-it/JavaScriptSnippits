// ============================================================
// 1. GAME SCORE BINARY SEARCH
// Search for a player's score in a sorted list.
// ============================================================

const gameScores = [
    100, 250, 400, 550, 700,
    850, 1000, 1250, 1500, 2000
];

function searchGameScore(scores, target) {
    let low = 0;
    let high = scores.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (scores[mid] === target) {
            return mid;
        }

        if (scores[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}

console.log("GAME SCORE SEARCH");
console.log("Score 1000 found at index:", searchGameScore(gameScores, 1000));


// ============================================================
// 2. MARS COLONY CITY BINARY SEARCH
// Search for a Mars colony city by name.
// ============================================================

const marsCities = [
    "Ares City",
    "Aurora City",
    "Elysium City",
    "Horizon City",
    "Olympus City",
    "Phobos City",
    "Red Valley",
    "Tharsis City",
    "Valles City",
    "Zephyr City"
];

function searchMarsCity(cities, target) {
    let low = 0;
    let high = cities.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (cities[mid] === target) {
            return mid;
        }

        if (cities[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}

console.log("\nMARS COLONY SEARCH");
console.log(
    "Olympus City found at index:",
    searchMarsCity(marsCities, "Olympus City")
);


// ============================================================
// 3. LARGE STORE CUSTOMER PRODUCT SEARCH
// Search customers by the product they purchased.
// customer1, customer2, customer3, etc.
// ============================================================

const storeCustomers = [
    { customer: "customer1", product: "Laptop" },
    { customer: "customer2", product: "Monitor" },
    { customer: "customer3", product: "Mouse" },
    { customer: "customer4", product: "Keyboard" },
    { customer: "customer5", product: "Phone" },
    { customer: "customer6", product: "Tablet" },
    { customer: "customer7", product: "Television" },
    { customer: "customer8", product: "Headphones" },
    { customer: "customer9", product: "Camera" },
    { customer: "customer10", product: "Printer" }
];

// Sort by product because binary search requires sorted data.
storeCustomers.sort((a, b) =>
    a.product.localeCompare(b.product)
);

function searchCustomerProduct(customers, targetProduct) {
    let low = 0;
    let high = customers.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (customers[mid].product === targetProduct) {
            return customers[mid];
        }

        if (customers[mid].product < targetProduct) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return null;
}

console.log("\nSTORE CUSTOMER SEARCH");

const storeResult =
    searchCustomerProduct(storeCustomers, "Laptop");

console.log("Customer who purchased Laptop:", storeResult);


// ============================================================
// 4. DATABASE RECORD BINARY SEARCH
// Search a database record using its ID.
// ============================================================

const databaseRecords = [
    { id: 1001, name: "Record A" },
    { id: 1002, name: "Record B" },
    { id: 1003, name: "Record C" },
    { id: 1004, name: "Record D" },
    { id: 1005, name: "Record E" },
    { id: 1006, name: "Record F" },
    { id: 1007, name: "Record G" },
    { id: 1008, name: "Record H" },
    { id: 1009, name: "Record I" },
    { id: 1010, name: "Record J" }
];

function searchDatabaseRecord(records, targetID) {
    let low = 0;
    let high = records.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (records[mid].id === targetID) {
            return records[mid];
        }

        if (records[mid].id < targetID) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return null;
}

console.log("\nDATABASE RECORD SEARCH");

console.log(
    "Record 1007:",
    searchDatabaseRecord(databaseRecords, 1007)
);


// ============================================================
// 5. MAXIMUM GOLD VALUE BINARY SEARCH
// Search for the largest gold value in a sorted dataset.
// ============================================================

const goldValues = [
    100,
    250,
    500,
    750,
    1000,
    1500,
    2000,
    3000,
    5000,
    10000
];

function findMaximumGoldValue(gold) {
    let low = 0;
    let high = gold.length - 1;

    while (low < high) {
        const mid = Math.floor((low + high + 1) / 2);

        if (gold[mid] > gold[mid - 1]) {
            low = mid;
        } else {
            high = mid - 1;
        }
    }

    return gold[low];
}

console.log("\nMAXIMUM GOLD VALUE SEARCH");

console.log(
    "Maximum gold value:",
    findMaximumGoldValue(goldValues)
);


// ============================================================
// 6. STUDENT ID BINARY SEARCH
// ============================================================

const studentIDs = [
    101,
    105,
    110,
    115,
    120,
    125,
    130,
    135,
    140,
    145
];

function searchStudentID(ids, target) {
    let low = 0;
    let high = ids.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (ids[mid] === target) {
            return mid;
        }

        if (ids[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}

console.log("\nSTUDENT ID SEARCH");

console.log(
    "Student ID 125 found at index:",
    searchStudentID(studentIDs, 125)
);


// ============================================================
// 7. BOOK ISBN BINARY SEARCH
// ============================================================

const books = [
    { isbn: 1000001, title: "JavaScript Basics" },
    { isbn: 1000002, title: "Algorithms" },
    { isbn: 1000003, title: "Data Structures" },
    { isbn: 1000004, title: "Web Development" },
    { isbn: 1000005, title: "Node.js" },
    { isbn: 1000006, title: "React" },
    { isbn: 1000007, title: "Database Systems" },
    { isbn: 1000008, title: "Computer Science" }
];

function searchBookISBN(books, targetISBN) {
    let low = 0;
    let high = books.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (books[mid].isbn === targetISBN) {
            return books[mid];
        }

        if (books[mid].isbn < targetISBN) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return null;
}

console.log("\nBOOK ISBN SEARCH");

console.log(
    searchBookISBN(books, 1000005)
);


// ============================================================
// 8. ROCKET ID BINARY SEARCH
// ============================================================

const rockets = [
    1001,
    1005,
    1010,
    1015,
    1020,
    1025,
    1030,
    1035,
    1040,
    1045
];

function searchRocketID(rocketIDs, target) {
    let low = 0;
    let high = rocketIDs.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (rocketIDs[mid] === target) {
            return mid;
        }

        if (rocketIDs[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}

console.log("\nROCKET ID SEARCH");

console.log(
    "Rocket 1030 found at index:",
    searchRocketID(rockets, 1030)
);


// ============================================================
// 9. EMPLOYEE SALARY BINARY SEARCH
// ============================================================

const employeeSalaries = [
    35000,
    40000,
    45000,
    50000,
    55000,
    60000,
    65000,
    70000,
    80000,
    100000
];

function searchSalary(salaries, targetSalary) {
    let low = 0;
    let high = salaries.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (salaries[mid] === targetSalary) {
            return mid;
        }

        if (salaries[mid] < targetSalary) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}

console.log("\nEMPLOYEE SALARY SEARCH");

console.log(
    "Salary $70,000 found at index:",
    searchSalary(employeeSalaries, 70000)
);


// ============================================================
// 10. TEMPERATURE BINARY SEARCH
// Search for a temperature in a sorted dataset.
// ============================================================

const temperatures = [
    -20,
    -10,
    0,
    5,
    10,
    15,
    20,
    25,
    30,
    35,
    40
];

function searchTemperature(temps, targetTemperature) {
    let low = 0;
    let high = temps.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (temps[mid] === targetTemperature) {
            return mid;
        }

        if (temps[mid] < targetTemperature) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}

console.log("\nTEMPERATURE SEARCH");

console.log(
    "25 degrees found at index:",
    searchTemperature(temperatures, 25)
);
