function isWeekend(date) {
  const day = date.getDay();
  return day === 0 || day === 6;
}

// Get periods for a specific day
function getPeriodsForDay(day, timetable) {
  return timetable[day] || 0;
}

// Count classes between two dates
function countClasses(start, end, timetable) {
  let total = 0;
  let current = new Date(start);

  while (current <= end) {
    if (!isWeekend(current)) {
      let day = current.getDay();
      total += getPeriodsForDay(day, timetable);
    }
    current.setDate(current.getDate() + 1);
  }

  return total;
}

function calculate() {
  let attendancePercent = parseFloat(document.getElementById("attendance").value);

  let startDate = new Date(document.getElementById("startDate").value);
  let todayDate = new Date(document.getElementById("todayDate").value);
  let endDate = new Date(document.getElementById("endDate").value);

  // Timetable mapping (0=Sun, 1=Mon...)
  let timetable = {
    1: parseInt(document.getElementById("mon").value) || 0,
    2: parseInt(document.getElementById("tue").value) || 0,
    3: parseInt(document.getElementById("wed").value) || 0,
    4: parseInt(document.getElementById("thu").value) || 0,
    5: parseInt(document.getElementById("fri").value) || 0
  };

  let totalSoFar = countClasses(startDate, todayDate, timetable);
  let totalRemaining = countClasses(todayDate, endDate, timetable);

  // Classes attended so far
  let attended = (attendancePercent / 100) * totalSoFar;

  // Required for 75%
  let required75 = 0.75 * (totalSoFar + totalRemaining);
  let mustAttend75 = Math.max(0, Math.ceil(required75 - attended));

  // Required for 90%
  let required90 = 0.9 * (totalSoFar + totalRemaining);
  let mustAttend90 = Math.max(0, Math.ceil(required90 - attended));

  // Safe bunks
  let safeBunks = totalRemaining - mustAttend75;

  // Output
  document.getElementById("totalSoFar").innerText = totalSoFar;
  document.getElementById("remaining").innerText = totalRemaining;
  document.getElementById("must75").innerText = mustAttend75;
  document.getElementById("must90").innerText = mustAttend90;

  let bunkMeter = document.getElementById("bunkMeter");
  bunkMeter.innerText = "Safe Bunks: " + safeBunks;

  if (safeBunks < 0) {
    bunkMeter.className = "red";
  } else {
    bunkMeter.className = "green";
  }
}