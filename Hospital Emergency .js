let patients = [
  {
    name: "Ahmed",
    severity: 5,
    hasData: true,
    condition: "critical",
  },
  {
    name: "Mohamed",
    severity: 3,
    hasData: true,
    condition: "normal",
  },
  {
    name: "Ali",
    severity: 1,
    hasData: false,
    condition: "normal",
  },
  {
    name: "Sara",
    severity: 4,
    hasData: true,
    condition: "normal",
  },
  {
    name: "Eman",
    severity: 2,
    hasData: true,
    condition: "critical",
  },
];

let treatedImmediately = [];
let normalTreated = [];
let missingDataList = [];

for (let i = 0; i < patients.length; i++) {
  if (patients[i].hasData == false) {
    missingDataList.push(patients[i]);
  } else if (patients[i].condition == "critical") {
    treatedImmediately.push(patients[i]);
  } else {
    normalTreated.push(patients[i]);
  }
}

// ترتيب المرضى العاديين حسب الخطورة (من الأكبر للأصغر)
for (let i = 0; i < normalTreated.length - 1; i++) {
  for (let j = i + 1; j < normalTreated.length; j++) {
    if (normalTreated[i].severity < normalTreated[j].severity) {
      let temp = normalTreated[i];
      normalTreated[i] = normalTreated[j];
      normalTreated[j] = temp;
    }
  }
}

// طباعة النتائج
console.log("Treated Immediately:");
console.log(treatedImmediately);

console.log("Normal Treated:");
console.log(normalTreated);

console.log("Missing Data:");
console.log(missingDataList);
