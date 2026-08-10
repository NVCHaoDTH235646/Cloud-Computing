//hash password function
const hashPassword = (password) => {
  return `hashed_${password}$_${Date.now()}$`;
};

module.export = { hashPassword };
