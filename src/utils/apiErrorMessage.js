export function getApiErrorMessage(error) {
  const errorCode = error?.code;

  if (errorCode === "MISSING_API_KEY") {
    return "The RapidAPI key is missing. Add VITE_RAPID_API_KEY to your deployment environment variables and redeploy.";
  }

  if (errorCode === "INVALID_API_KEY") {
    return "The RapidAPI key was rejected. Check that your VITE_RAPID_API_KEY value is correct and active.";
  }

  if (errorCode === "RATE_LIMITED") {
    return "The API rate limit has been reached. Try again later or use a plan with more requests.";
  }

  if (errorCode === "REQUEST_FAILED") {
    return "The API request failed. Please check your RapidAPI subscription and try again.";
  }

  return "Something went wrong while loading data. Please try again later.";
}
