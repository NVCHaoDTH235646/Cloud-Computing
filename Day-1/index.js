//require
const AuthService = require("./auth");

//Definition
const auth = new AuthService();
const intro = "Hello, My name is Chi Hao, welcom to my project";
//1.function: Display

const display = () => {
  console.log(intro);
  console.log("Version: 1.0.0");
};

//2. Further Function: auth
const enhancedApp = () => {
  try {
    auth.regis("admin", "123");
    console.log(auth.login("admin", "123"));
  } catch (error) {
    console.log("Error: ", error.message);
  }
};

//invoked function
enhancedApp();
display();

module.exports = { intro, display };
