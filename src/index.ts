// Test pre-commit hook - updated config

export const greet = (name: string): string => {
  return `Hello, ${name}!`;
};

const message = greet("World");
console.log(message);
