let events = ["Login", "Firewall", "Database"];

// Add to the end
events.push("Network Scan");

// Remove from the end
events.pop();

// Remove from the beginning
events.shift();

// Add to the beginning
events.unshift("CRITICAL ALERT");

console.log(events);
