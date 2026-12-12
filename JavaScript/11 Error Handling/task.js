// Task 1
function register(username) {
  if (!username || username.trim() === "") {
    throw new Error("Username required");
  }
  return `Registered: ${username}`;
}

try {
  console.log(register(""));
} catch (error) {
  console.log(error.message);
}

// Task 2
function login(password) {
  if (password.length < 6) {
    throw new Error("Password too short");
  }
  return "Login successful";
}

try {
  console.log(login("123"));
} catch (error) {
  console.log(error.message);
}

// Task 3
function withdraw(balance, amount) {
  if (amount > balance) {
    throw new Error("Not enough balance");
  }
  return balance - amount;
}

try {
  console.log(withdraw(500, 800));
} catch (error) {
  console.log(error.message);
}

// Task 4
function processOrder(shouldFail = false) {
  try {
    console.log("Processing order");
    if (shouldFail) {
      throw new Error("Order failed");
    }
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Order process finished");
  }
}

processOrder(false);
processOrder(true);
