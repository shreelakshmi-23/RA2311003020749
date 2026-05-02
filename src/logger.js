export const logger = async (fnName, apiCall) => {
  const startTime = new Date().toISOString();

  try {
    const response = await apiCall();

    const endTime = new Date().toISOString();

    console.log({
      function: fnName,
      status: "SUCCESS",
      response,
      startTime,
      endTime
    });

    return response;

  } catch (error) {
    console.log({
      function: fnName,
      status: "ERROR",
      error: error.message,
      startTime
    });

    throw error;
  }
};