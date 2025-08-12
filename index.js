module.exports.cd = async function (fn, ...args) {
  try {
    const result = await fn(...args);
    return {
      status: true,
      result: result ? result : "",
    };
  } catch (error) {
    return {
      status: false,
      error: error,
    };
  };
};

module.exports.cdSync = function (fn, ...args) {
  try {
    const result = fn(...args);
    return {
      status: true,
      result: result ? result : "",
    };
  } catch (error) {
    return {
      status: false,
      error: error,
    };
  };
};
