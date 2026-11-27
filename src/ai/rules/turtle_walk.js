export const turtleWalk = async () => {
  const delay = Math.floor(Math.random() * (300000 - 30000 + 1) + 30000);
  return new Promise(resolve => setTimeout(resolve, delay));
};
