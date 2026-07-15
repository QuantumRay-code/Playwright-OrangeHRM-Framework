function generateEmployeeName() {
  const timestamp = Date.now();
  return {
    firstName: `AutoFirst_${timestamp}`,
    lastName: `AutoLast_${timestamp}`,
  };
}

module.exports = { generateEmployeeName };