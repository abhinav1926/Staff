const firstNames = ["Aarav", "Ananya", "Rahul", "Priya", "Ishaan", "Riya", "Ayaan", "Diya", "Kabir", "Navya", "Arjun", "Zara", "Vihaan", "Myra", "Krish", "Avni", "Rudra", "Neha", "Samar", "Aditya", "Rohan", "Sanya", "Tara", "Vikram", "Isha"];
const lastNames = ["Sharma", "Singh", "Verma", "Gupta", "Patel", "Das", "Kumar", "Rao", "Jain", "Shah", "Yadav", "Chauhan", "Bhat", "Nair", "Reddy", "Mehta", "Malhotra", "Kapur", "Chawla"];

// We'll store generated students here so they remain consistent across page navigations in the same session.
const studentsCache = {};

function generateRandomName(seed) {
  // Simple pseudo-random generator based on seed so we get consistent names per roll number
  const x = Math.sin(seed++) * 10000;
  const rand1 = x - Math.floor(x);
  const y = Math.sin(seed++) * 10000;
  const rand2 = y - Math.floor(y);
  
  const first = firstNames[Math.floor(rand1 * firstNames.length)];
  const last = lastNames[Math.floor(rand2 * lastNames.length)];
  return `${first} ${last}`;
}

export function getStudentsForClassAndSection(classNum, section) {
  const key = `${classNum}-${section}`;
  if (studentsCache[key]) {
    return studentsCache[key];
  }

  // Consistent generation logic
  // Hardcode the first 4 for 10-A to match the Marks screenshot exactly if requested,
  // but let's just make it consistent everywhere.
  
  const students = [];
  // For Class 10 Section A, enforce exact names for the first 4 to match original Marks UI
  if (key === '10-A') {
    students.push({ id: '10-A-1', roll: '01', name: 'Aarav Sharma' });
    students.push({ id: '10-A-2', roll: '02', name: 'Ananya Singh' });
    students.push({ id: '10-A-3', roll: '03', name: 'Rahul Verma' });
    students.push({ id: '10-A-4', roll: '04', name: 'Priya Gupta' });
  }

  const startIdx = students.length + 1;
  const totalStudents = 20 + Math.floor(Math.sin((parseInt(classNum) + section.charCodeAt(0))) * 10 + 10); // deterministic count ~ 20 to 40
  
  let seed = parseInt(classNum) * 100 + section.charCodeAt(0);
  
  for (let i = startIdx; i <= totalStudents; i++) {
    students.push({
      id: `${key}-${i}`,
      roll: i.toString().padStart(2, '0'),
      name: generateRandomName(seed + i)
    });
  }

  studentsCache[key] = students;
  return students;
}
