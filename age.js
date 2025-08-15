function calculateAge(birthYear, currentYear) {
  const birth = Number(birthYear);
  const current = Number(currentYear);

  if (!birthYear || !currentYear) {
    return "Invalid input: both birth year and current year are required.";
  }

  if (isNaN(birth) || isNaN(current)) {
    return "Invalid input: birth year and current year must be numbers.";
  }

  const age = current - birth;

  if (age < 0) {
    return "Invalid input: current year cannot be earlier than birth year.";
  }

  if (age > 130) {
    return "Invalid input: age seems unrealistically high.";
  }

   return `You are ${age} years old.`;
}
console.log(calculateAge(1990,2025));
console.log(calculateAge(2000,1995));
console.log(calculateAge("1995",2025));
console.log(calculateAge(1995,"2025"));
console.log(calculateAge("abcd","xyz"));
