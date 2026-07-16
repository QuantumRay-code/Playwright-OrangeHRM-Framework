function generateEmployeeName() {
  const timestamp = Date.now();
  return {
    firstName: `AutoFirst_${timestamp}`,
    lastName: `AutoLast_${timestamp}`,
  };
}

function generateUsername() {
  const timestamp = Date.now();
  return `AutoUser_${timestamp}`;
}

module.exports = { generateEmployeeName, generateUsername };