const squares = [];
    function createBoard() {
        for (let i = 0; i < layout.length; i++) {
            const square = document.createElement("div")
            square.id = i;
            grid.appendChild(square)
            squares.push(square)
            if (layout[i] === 0) {
                squares[i].classList.add("pac-dot");}
            if (layout[i] === 1) {
                squares[i].classList.add("wall");}
            if (layout[i] === 2) {
                squares[i].classList.add("ghost-lair");}
            if (layout[i] === 3) {
                squares[i].classList.add("power-pellet");}}}
    createBoard()
    //create Characters
    // draw pac-man onto the board
    let pacmanCurrentIndex = 490
    squares[pacmanCurrentIndex].classList.add("pac-man")
    //move pacman
    function movePacman(e) {
        squares[pacmanCurrentIndex].classList.remove("pac-man")
        // switch (e.keyCode) { deprecated
        switch (e.key) {
            // case 37:
            case "ArrowLeft":
                if (
                    pacmanCurrentIndex % width !== 0 &&
                    !squares[pacmanCurrentIndex - 1].classList.contains("wall") &&
                    !squares[pacmanCurrentIndex - 1].classList.contains("ghost-lair")
                ) {
                    pacmanCurrentIndex -= 1
                }
                if ((pacmanCurrentIndex - 1) === 363) {
                    pacmanCurrentIndex = 391
                }
                break
            case "ArrowUp":
                // case 38:
                if (
                    pacmanCurrentIndex - width >= 0 &&
                    !squares[pacmanCurrentIndex - width].classList.contains("wall") &&
                    !squares[pacmanCurrentIndex - width].classList.contains("ghost-lair")

                ) {
                    pacmanCurrentIndex -= width
                }
                break
            case "ArrowRight":
                // case 39:
                if (
                    pacmanCurrentIndex % width < width - 1 &&
                    !squares[pacmanCurrentIndex + 1].classList.contains("wall") &&
                    !squares[pacmanCurrentIndex + 1].classList.contains("ghost-lair")
                ) {
                    pacmanCurrentIndex += 1
                }
                if (
                    (pacmanCurrentIndex + 1) === 392
                ) {
                    pacmanCurrentIndex = 364
                }
                break
            case "ArrowDown":
                // case 40:
                if (
                    pacmanCurrentIndex + width < width * width &&
                    !squares[pacmanCurrentIndex + width].classList.contains("wall") &&
                    !squares[pacmanCurrentIndex + width].classList.contains("ghost-lair")
                ) {
                    pacmanCurrentIndex += width
                }
                break
        }
        squares[pacmanCurrentIndex].classList.add("pac-man")
        pacDotEaten()
        powerPelletEaten()
        checkForGameOver()
        checkForWin()
    }

    document.addEventListener("keyup", movePacman)

    //what happens when you eat a pac-dot
    function pacDotEaten() {
        if (squares[pacmanCurrentIndex].classList.contains("pac-dot")) {
            score++
            scoreDisplay.innerHTML = score
            squares[pacmanCurrentIndex].classList.remove("pac-dot")
        }
    }

    //what happens when you eat a power-pellet
    function powerPelletEaten() {
        if (squares[pacmanCurrentIndex].classList.contains("power-pellet")) {
            score += 10
            scoreDisplay.innerHTML = score
            ghosts.forEach(ghost => ghost.isScared = true)
            setTimeout(unScareGhosts, 10000)
            squares[pacmanCurrentIndex].classList.remove("power-pellet")
        }
    }

    //make the ghosts stop flashing
    function unScareGhosts() {
        ghosts.forEach(ghost => ghost.isScared = false)
    }

    //create ghosts using Constructor
    class Ghost {
        constructor(className, startIndex, speed) {
            this.className = className
            this.startIndex = startIndex
            this.speed = speed
            this.currentIndex = startIndex
            this.isScared = false
            this.timerId = NaN
        }
    }

    //all my ghosts
    const ghosts = [
        new Ghost("blinky", 348, 250),
        new Ghost("pinky", 340, 400),
        new Ghost("inky", 351, 300),
        new Ghost("clyde", 379, 500),
    ]

    //draw my ghosts onto the grid
    ghosts.forEach(ghost =>
        squares[ghost.currentIndex].classList.add(ghost.className, "ghost"))

    //move ghosts randomly
    ghosts.forEach(ghost => moveGhost(ghost))

    function moveGhost(ghost) {
        const directions = [-1, 1, width, -width]
        let direction = directions[Math.floor(Math.random() * directions.length)]

        ghost.timerId = setInterval(function () {
            //if next square your ghost is going to go to does not have a ghost and does not have a wall
            if (
                !squares[ghost.currentIndex + direction].classList.contains("ghost") &&
                !squares[ghost.currentIndex + direction].classList.contains("wall")
            ) {
                squares[ghost.currentIndex].classList.remove(ghost.className, "ghost", "scared-ghost")
                ghost.currentIndex += direction
                squares[ghost.currentIndex].classList.add(ghost.className, "ghost")
                // else find a new random direction to go in
            } else direction = directions[Math.floor(Math.random() * directions.length)]
            // if the ghost is currently scared
            if (ghost.isScared) {
                squares[ghost.currentIndex].classList.add("scared-ghost")
            }
            //if the ghost is currently scared and pacman is on it
            if (ghost.isScared && squares[ghost.currentIndex].classList.contains("pac-man")) {
                ghost.isScared = false
                squares[ghost.currentIndex].classList.remove(ghost.className, "ghost", "scared-ghost")
                ghost.currentIndex = ghost.startIndex
                score += 100
                scoreDisplay.innerHTML = score
                squares[ghost.currentIndex].classList.add(ghost.className, "ghost")
            }
            checkForGameOver()
        }, ghost.speed)
    }

    //check for a game over
    function checkForGameOver() {
        if (
            squares[pacmanCurrentIndex].classList.contains("ghost") &&
            !squares[pacmanCurrentIndex].classList.contains("scared-ghost")) {
            ghosts.forEach(ghost => clearInterval(ghost.timerId))
            document.removeEventListener("keyup", movePacman)
            setTimeout(function () {
                alert("Game Over")
            }, 500)
        }
    }

    //check for a win - change the winning score to whatever you wish
    function checkForWin() {
        if (score >= 274) {
            ghosts.forEach(ghost => clearInterval(ghost.timerId))
            document.removeEventListener("keyup", movePacman)
            setTimeout(function () {
                alert("You have WON!")
            }, 500)
        }
    }
})
const total = 0;
const orderItems = [];
const mongoose = require("mongoose");
fs.writeFileSync(
  path.join(dataDirectory, "robots.json"),
  jsonData
);
const fileData = fs.readFileSync(
  path.join(dataDirectory, "robots.json"),
  "utf8"
);
const loadedRobots = JSON.parse(fileData);
console.log("\nROBOT FLEET");
// =========================================
// 50 Algorithims
// =========================================
function mergeSortedArrays(arr1, arr2) {
    let i = 0;
    let j = 0;
    let result = [];
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            result.push(arr1[i]);
            i++;
        } else {
            result.push(arr2[j]);
            j++;
        }
    }
    // Add remaining elements
    while (i < arr1.length) {
        result.push(arr1[i]);
        i++;
    }
    while (j < arr2.length) {
        result.push(arr2[j]);
        j++;
    }
    return result;
}
console.log(
    mergeSortedArrays([1, 3, 5, 7], [2, 4, 6, 8])
);
// [1, 2, 3, 4, 5, 6, 7, 8]
// REVERSE A STRING
function reverseString(str) {
    return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // "olleh"
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString('hello World'))

function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("Hello World"));

function reverseString(str) {
  return str.split('').reverse().join('')
}
console.log(reverseString("Hellow World"));

function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("Hellow World"));

function reverseString(str) {
  return str.split('').reverse().join("");
}
console.log(reverseString("Hello World"));

function reverseString(str) {
  return str.split('').reverse().join("");
}
console.log(reverseString("Hellow World"));
// ==========================================
// PALINDROME
// ==========================================
function isPalindrome(str) {
    let reversed = str.split('').reverse().join('');

    return str === reversed;
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("hello")); // false
function isPalindrome(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
}
console.log(isPalindrome("Hello World"));
console.log(isPalindrome("Hello World"));
// =============================================
function isPalindrome(str) {
    for (let i = 0; i < str.length / 2; i++) {
        if (str[i] !== str[str.length - 1 - i]) {
            return false;
        }
    }

    return true;
}

console.log(isPalindrome("madam"));   // true
console.log(isPalindrome("hello"));   // false
console.log(isPalindrome("racecar")); // true

function isPalindrome(str) {
  for(let i = 0; i < str.length / 2; i++) {
    if(str[i] !== str[str.length - 1 - i]) {
      return false;
    }
  }
}
function isPalindrome(str) {
  for (let i = 0; i < str.length / 2; i++) {
    if(str[i] !== str[str.length - 1 - i]) {
      return false;
    }
  }
}
// ==========================================
function isPalindrome(str) {
    let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');

    return cleaned === cleaned.split('').reverse().join('');
}

console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

function isPalindrome(str) {
  let cleaned= str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
// =======================================================

// ==========================================
class HashTable {
  constructor(size = 10) {
    this.table = new Array(size);
    this.size = size;
  }
  hash(key) {
    let total = 0;
    for(let i = 0; i < key.length; i++) {
      total += key.chatCodeAt(i);
    }
    return total % this.size;
  }
  set(key, value) {
    const index = this.hash(key);
    if(!this.table[index]) {
      this.table[index] = [];
    }
    this.table[index].push(key, value);
  }
  get(key) {
    const index = this.hash(key);
    const bucket = this.table[index];
    if(!bucket) {
      return undefined;
    }
    for(const , [storedKey, value] of bucket) {
      if(storedKey == key) {
        return value;
      }
    }
    return undefined;
  }
  has(key) {
    return this.get(key) !== undefined;
  }
  delete(key) {
    const index = this.hash(key);
    const bucket = this.table[index];
    if(!bucket) {
      return false;
    }
    const position = bucket.firstIndex(
      ([storedKey]) => storedKey === key
    );
    if(position === -1) {
      return false;
    }
    bucket.splice(position, 1);
    return true;
  }
  bucket.splice(position, 1);
  return true;
}

function oneAway(first, second) {
  if (Math.abs(first.length - second.length) > 1) {
    return false;
  }

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < first.length && j < second.length) {
    if (first[i] === second[j]) {
      i++;
      j++;
      continue;
    }

    edits++;

    if (edits > 1) return false;

    if (first.length > second.length) {
      i++; // Deletion from first
    } else if (second.length > first.length) {
      j++; // Insertion into first
    } else {
      i++; // Replacement
      j++;
    }
  }

  return true;
}

console.log(oneAway("pale", "ple"));  // true
console.log(oneAway("pale", "bale")); // true
console.log(oneAway("pale", "bake")); // false
console.log(oneAway("pale", "pale")); // true
//===================================================
function palindromePermutation(str) {
  const counts = new Map();

  for (const char of str.toLowerCase()) {
    if (char === " ") continue;

    counts.set(char, (counts.get(char) || 0) + 1);
  }

  let oddCounts = 0;

  for (const count of counts.values()) {
    if (count % 2 !== 0) oddCounts++;
  }

  return oddCounts <= 1;
}

console.log(palindromePermutation("Tact Coa")); // true
console.log(palindromePermutation("Hello"));    // false
//=========================================================
function urlify(str) {
  return str.trim().replace(/ /g, "%20");
}
function urlify(str) {
  return str.trim().replace(/ /g, "%20");
}
console.log(urlify("Moon"));

console.log(urlify("Hello World"));

const a = [1,2, 3, 4, 5, 2, 3, 6];
let diplicate = a.filter((value, index) =>
  a.indexOf(value) !== index &&
  a.lastIndexOf(value) === index);

console.log(diplicate);

const a = [1, 2, 3, 4, 5, 2, 3, 6];
let diplicate = [];

a.recude((account, current) => {
  if(account.indexOf(current) === -1 &&
    a.indexOf(current) !== a.lastIndexOf(current)) {
      account.push(current);
    }
  return account;
}, duplicate);
console.log(duplicate);

function checkPermutation(str1, str2) {
  if (str1.length !== str2.length) return false;

  const counts = new Map();

  for (const char of str1) {
    counts.set(char, (counts.get(char) || 0) + 1);
  }

  for (const char of str2) {
    if (!counts.has(char)) return false;

    counts.set(char, counts.get(char) - 1);

    if (counts.get(char) < 0) return false;
  }

  return true;
}

console.log(checkPermutation("listen", "silent")); // true
console.log(checkPermutation("hello", "world"));  // false
// ===========================================================
class HashTable {
  constructor(capacity = 17) {
    this.capacity = capacity;
    this.table = Array.from({ length: capacity }, () => []);
    this.size = 0;
  }

  // 1. Convert a string key into a table index.
  hash(key) {
    let hashValue = 0;
    for (const char of String(key)) {
      hashValue = (hashValue * 31 + char.charCodeAt(0))
        % this.capacity;
    }
    return hashValue;
  }

  // 2. Insert or update a key-value pair.
  insert(key, value) {
    const index = this.hash(key);
    const bucket = this.table[index];
    const existing = bucket.find(entry => entry[0] === key);

    if (existing) {
      existing[1] = value;
    } else {
      bucket.push([key, value]);
      this.size++;
    }
  }

  // 3. Search for a key and return its value.
  search(key) {
    const bucket = this.table[this.hash(key)];
    const entry = bucket.find(item => item[0] === key);
    return entry ? entry[1] : undefined;
  }

  // 4. Delete a key-value pair.
  deleteKey(key) {
    const bucket = this.table[this.hash(key)];
    const index = bucket.findIndex(item => item[0] === key);

    if (index === -1) return false;

    bucket.splice(index, 1);
    this.size--;
    return true;
  }

  // 5. Check whether a key exists.
  containsKey(key) {
    return this.table[this.hash(key)]
      .some(entry => entry[0] === key);
  }

  // 6. Return all stored keys.
  getKeys() {
    return this.table.flat().map(entry => entry[0]);
  }

  // 7. Return all stored values.
  getValues() {
    return this.table.flat().map(entry => entry[1]);
  }

  // 8. Return the number of entries.
  getSize() {
    return this.size;
  }

  // 9. Check whether the table is empty.
  isEmpty() {
    return this.size === 0;
  }

  // 10. Clear all entries.
  clear() {
    this.table = Array.from(
      { length: this.capacity }, () => []
    );
    this.size = 0;
  }

  // 11. Calculate the load factor.
  loadFactor() {
    return this.size / this.capacity;
  }

  // 12. Resize the table and reinsert all entries.
  resize(newCapacity) {
    const entries = this.table.flat();
    this.capacity = newCapacity;
    this.table = Array.from(
      { length: newCapacity }, () => []
    );
    this.size = 0;

    for (const [key, value] of entries) {
      this.insert(key, value);
    }
  }

  // 13. Return the bucket handling a collision.
  handleCollision(key) {
    return this.table[this.hash(key)];
  }

  // 14. Find an available slot using linear probing.
  linearProbe(key) {
    const start = this.hash(key);

    for (let step = 0; step < this.capacity; step++) {
      const index = (start + step) % this.capacity;
      const bucket = this.table[index];

      if (bucket.length === 0 ||
          bucket.some(entry => entry[0] === key)) {
        return index;
      }
    }

    return -1;
  }

  // 15. Find a slot using quadratic probing.
  quadraticProbe(key) {
    const start = this.hash(key);

    for (let step = 0; step < this.capacity; step++) {
      const index =
        (start + step * step) % this.capacity;

      const bucket = this.table[index];

      if (bucket.length === 0 ||
          bucket.some(entry => entry[0] === key)) {
        return index;
      }
    }

    return -1;
  }

  // 16. Rehash all entries into a new table.
  rehash() {
    this.resize(this.capacity * 2 + 1);
  }

  // 17. Count how often each item occurs.
  frequencyCount(items) {
    const counts = new Map();

    for (const item of items) {
      counts.set(item, (counts.get(item) || 0) + 1);
    }

    return counts;
  }

  // 18. Find indices of two numbers adding to target.
  twoSum(numbers, target) {
    const seen = new Map();

    for (let i = 0; i < numbers.length; i++) {
      const complement = target - numbers[i];

      if (seen.has(complement)) {
        return [seen.get(complement), i];
      }

      seen.set(numbers[i], i);
    }

    return null;
  }

  // 19. Group words that are anagrams.
  groupAnagrams(words) {
    const groups = new Map();

    for (const word of words) {
      const key = word.toLowerCase()
        .split("")
        .sort()
        .join("");

      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(word);
    }

    return [...groups.values()];
  }

  // 20. Display the table and its buckets.
  displayTable() {
    console.table(
      this.table.flatMap((bucket, index) =>
        bucket.map(([key, value]) => ({
          bucket: index,
          key,
          value
        }))
      )
    );
  }
}

// Test the hash table.
const ht = new HashTable(17);

ht.insert("Mars", 225000000);
ht.insert("Earth", 0);
ht.insert("Saturn", 1427000000);

console.log("Search Mars:", ht.search("Mars"));
console.log("Contains Earth:", ht.containsKey("Earth"));
console.log("Keys:", ht.getKeys());
console.log("Values:", ht.getValues());
console.log("Size:", ht.getSize());
console.log("Load factor:", ht.loadFactor());
console.log("Linear probe:", ht.linearProbe("Jupiter"));
console.log("Quadratic probe:", ht.quadraticProbe("Neptune"));
console.log("Frequencies:",
  [...ht.frequencyCount(["A", "B", "A", "C", "B"])]);
console.log("Two Sum:", ht.twoSum([2, 7, 11, 15], 9));
console.log("Anagrams:",
  ht.groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

ht.displayTable();

ht.deleteKey("Earth");
console.log("After deletion:", ht.getKeys());

ht.rehash();
console.log("After rehash:", ht.getKeys());

// TEST DIFFERENT FUNCTIONS
// Practecing functions
var grid = document.getElementById("grid");
var testMode = false; //Turn this variable to true to see where the mines are
generateGrid();
function generateGrid() {
  //generate 10 by 10 grid
  grid.innerHTML="";
  for (var i=0; i<10; i++) {
    row = grid.insertRow(i);
    for (var j=0; j<10; j++) {
      cell = row.insertCell(j);
      cell.onclick = function() { clickCell(this); };
      var mine = document.createAttribute("data-mine");       
      mine.value = "false";             
      cell.setAttributeNode(mine);
    }}addMines();}
function addMines() {
  //Add mines randomly
  for (var i=0; i<20; i++) {
    var row = Math.floor(Math.random() * 10);
    var col = Math.floor(Math.random() * 10);
    var cell = grid.rows[row].cells[col];
    cell.setAttribute("data-mine","true");
    if (testMode) cell.innerHTML="X";
  }}
function revealMines() {
    //Highlight all mines in red
    for (var i=0; i<10; i++) {
      for(var j=0; j<10; j++) {
        var cell = grid.rows[i].cells[j];
        if (cell.getAttribute("data-mine")=="true") cell.className="mine";
      }}}
function checkLevelCompletion() {
  var levelComplete = true;
    for (var i=0; i<10; i++) {
      for(var j=0; j<10; j++) {
        if ((grid.rows[i].cells[j].getAttribute("data-mine")=="false") && (grid.rows[i].cells[j].innerHTML=="")) levelComplete=false;
      }
  }
  if (levelComplete) {
    alert("You Win!");
    revealMines();
  }
}

function clickCell(cell) {
  //Check if the end-user clicked on a mine
  if (cell.getAttribute("data-mine")=="true") {
    revealMines();
    alert("Game Over");
  } else {
    cell.className="clicked";
    //Count and display the number of adjacent mines
    var mineCount=0;
    var cellRow = cell.parentNode.rowIndex;
    var cellCol = cell.cellIndex;
    //alert(cellRow + " " + cellCol);
    for (var i=Math.max(cellRow-1,0); i<=Math.min(cellRow+1,9); i++) {
      for(var j=Math.max(cellCol-1,0); j<=Math.min(cellCol+1,9); j++) {
        if (grid.rows[i].cells[j].getAttribute("data-mine")=="true") mineCount++; }}
    cell.innerHTML=mineCount;
    if (mineCount==0) { 
      //Reveal all adjacent cells as they do not have a mine
      for (var i=Math.max(cellRow-1,0); i<=Math.min(cellRow+1,9); i++) {
        for(var j=Math.max(cellCol-1,0); j<=Math.min(cellCol+1,9); j++) {
          //Recursive Call
          if (grid.rows[i].cells[j].innerHTML=="") clickCell(grid.rows[i].cells[j]);
        }}} checkLevelCompletion(); }}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
// 1. Create the player
async function createPlayer() {
  await sleep(300);
  return { hp: 100, coins: 0, potions: 2, level: 1 };
}
async function createPlayer() {
  await sleep(300);
  return { hp: 100, coins: 0, potions: 2, level: 1};
}
 
// 2. Explore the dungeon
async function explore() {
  console.log("🗺️ Exploring the dungeon...");
  await sleep(700);
  return ["monster", "coins", "potion", "treasure"][
    Math.floor(Math.random() * 4)
  ];
}
async function explore() {
  console.log("Exploring the dungeon...");
  await sleep(700);
}
 
// 3. Find a monster
async function findMonster() {
  await sleep(300);
  return {
    name: "Goblin",
    hp: 30,
    damage: 12
  };
}

// 4. Fight the monster
async function fight(player, monster) {
  console.log(`⚔️ A ${monster.name} appears!`);

  while (player.hp > 0 && monster.hp > 0) {
    await sleep(500);
    monster.hp -= 15;
    console.log(`You attack! Monster HP: ${Math.max(0, monster.hp)}`);

    if (monster.hp > 0) {
      player.hp -= monster.damage;
      console.log(`Monster attacks! Your HP: ${player.hp}`);
    }
  }
  async function flight(player, monster) {
    console.log('A ${monster.name} appears!')
  }

  if (player.hp > 0) {
    console.log("🏆 Monster defeated!");
    player.coins += 10;
    player.level++;
    return true;
  }

  return false;
}

// 5. Collect coins
async function collectCoins(player) {
  await sleep(400);
  const found = Math.floor(Math.random() * 21) + 5;
  player.coins += found;
  console.log(`🪙 You collected ${found} coins!`);
}
async function collections(player) {
  await sleep(400);
  const found = Math.floor(Math.random() * 21) + 5;
}
// 6. Find a potion
async function findPotion(player) {
  await sleep(400);
  player.potions++;
  console.log("🧪 You found a health potion!");
}

// 7. Drink a potion
async function drinkPotion(player) {
  if (player.potions <= 0) {
    console.log("No potions left!");
    return;
  }
  async function drinkPotion(player) {
    if(player.portions <= 0) {
      console.log("No potions left");
      return;
    }
  } 

  await sleep(300);
  player.potions--;
  player.hp = Math.min(100, player.hp + 35);
  console.log(`💚 Healed! HP: ${player.hp}`);
}

// 8. Open the treasure chest
async function openTreasure(player) {
  await sleep(800);
  const reward = 50;
  player.coins += reward;
  console.log(`💎 Treasure found! +${reward} coins`);
}

// 9. Display player status
async function showStatus(player) {
  await sleep(200);
  console.log("\n📊 PLAYER STATUS");
  console.log(`❤️ HP: ${player.hp}`);
  console.log(`🪙 Coins: ${player.coins}`);
  console.log(`🧪 Potions: ${player.potions}`);
  console.log(`⭐ Level: ${player.level}\n`);
}

// 10. Run the game
async function startGame() {
  const player = await createPlayer();
  const player = await createPlayer();
  console.log("DUNGEON QUEST STARTED!")

  console.log("🏰 DUNGEON QUEST STARTED!");

  for (let turn = 1; turn <= 8; turn++) {
    if (player.hp <= 0) break;

    console.log(`\n--- Turn ${turn} ---`);
    const event = await explore();
    consle.log('\n--- Turn ${turn} ---');
    const event = await explore();

    if (event === "monster") {
      const monster = await findMonster();
      const won = await fight(player, monster);
      if (!won) break;
    } else if (event === "coins") {
      await collectCoins(player);
    } else if (event === "potion") {
      await findPotion(player);
    } else if (event === "treasure") {
      await openTreasure(player);
      console.log("🎉 You found the treasure!");
      break;
    }

    if (player.hp > 0 && player.hp <= 40 && player.potions > 0) {
      await drinkPotion(player);
    }

    await showStatus(player);
  }

  console.log(
    player.hp > 0
      ? `🏁 Game over! Final score: ${player.coins} coins`
      : "💀 You were defeated in the dungeon!"
  );

  await showStatus(player);
}
startGame();
startGame();
function runLoop() {
  stopTimer();
  if(!running || paused) return;
  timer = setTimeout(() => {
    performStep();
    if(running && !paused) {
      runLoop();
    }
  }, Number(speed.value));
}
frontier = [...queue];
current = next;
stepCount++;
function showPath() {
  if(!target) return;
  let node == target;
  const path = [];
  while(node) {
    path.push(node);
    node = parent[node];
  }
  path.reverse();
  path.forEach((name, index) => {
    setTimout(() => {
      nodeElements[name]
      ?.classList.add("path");
      if(index >0) {
        path[index - 1];
        const edge = edgeElements[
          '${previous}->${name}'
        ] ||
          edgeElements[
          '${name}->${previous}'
          ];
          edge?.classList.add("active");
      }, index * 100;)
    });
  })
}
path.forEach((name,index) => {
  setInterval();
})
function finishSearch(found) {
  running = false;
  paused = false;
  stepTimer();
}
function pausedSearch(){
  paused = !paused;
  if(paused) {
    stopTimer();
    systemStatus.textContent = "SEARCH PAUSED";
  }
}
function resetSearch(full = true) {
  stopTimer();
  running = false;
  paused = false;
  queue = [];
  visited.clear();
  parent = {};
  current = null;
  stepCount = 0;
  if(full) {
    target = "";
    searchInput.value = "";
    metricTarget.textContent = "-";
    system.Target.textContent = "-";
    SYSTEM.sTATUS.TEXTcONTENT = "system ready";
    STATUSdOT.CLASSlIST.REMOVE("BUSY");
    statusDot.classList.remove("busy");
    logEl.innerHTML = "";
  }
}
Object.values(nodeElements)
.forEach(node => {
  node.className = "node";
});
Object.values(edgeElements)
.forEach(edge => {
  edge.classsList.remove('active');
});
currentNodeEl.textContent = "-";
renderFrontier();
updateMetrics();
Graph() {
}

function drawPattern() {
  const size = 22;
  const rows = Math.floor Math.floor(canvas.clientHeight / size);
  const cols = Math.floor(canvas.clentWidth / size);
}
function searchKey(key) {
  highlight=-1;
  foundSlots=[];
  let index-hash(key);
  let probes=0;
  while(probes<TABLE-index){
    highlight=index;
    operations++;
    if(table[index] && table[index].key===key)
  }
}
