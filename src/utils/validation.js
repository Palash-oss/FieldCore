export const validateLogin = (email, password) => {
  const errors = {};
  if (!email) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.email = "Email is invalid";
  }

  if (!password) {
    errors.password = "Password is required";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  return errors;
};

export const validateDPR = (data) => {
  const errors = {};

  if (!data.projectId) errors.projectId = "Project selection is required";
  if (!data.date) errors.date = "Date is required";
  if (!data.weather) errors.weather = "Weather condition is required";
  
  if (!data.workDescription) {
    errors.workDescription = "Work description is required";
  } else if (data.workDescription.length < 20) {
    errors.workDescription = "Minimum 20 characters required";
  }

  if (!data.workerCount) {
    errors.workerCount = "Worker count is required";
  } else if (data.workerCount < 1 || data.workerCount > 500) {
    errors.workerCount = "Count must be between 1 and 500";
  }

  if (!data.photos || data.photos.length === 0) {
    errors.photos = "At least one photo is required";
  }

  return errors;
};
