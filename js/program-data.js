(() => {
const programCategories = {
  Engineering: {
    programs: ["Civil Engineer", "Computer Engineer", "Mechanical Engineer", "Electrical Engineer"],
    description: "Explore engineering entrance preparation by branch.",
  },
  IT: { programs: ["BIT", "BSc CSIT", "BCA-IT"] },
  Management: { programs: ["BHM", "BBA", "BBM"] },
  CA: {
    programs: ["CA", "ACCA"],
    description: "CA and ACCA are professional accountancy qualifications rather than bachelor's degrees.",
  },
  "MBBS & Healthcare": { programs: ["MBBS", "BSc Nursing", "BDS", "Pharmacy", "BPH"] },
};

// Concise, general introductions; actual curricula and availability vary.
const programSummaries = {
  "Civil Engineer": "Study the planning, design and construction of infrastructure such as roads, bridges and buildings.",
  "Computer Engineer": "Explore computer hardware, software, networks and the systems that connect them.",
  "Mechanical Engineer": "Learn about the design, manufacture and operation of machines and mechanical systems.",
  "Electrical Engineer": "Explore electrical circuits, power systems, electronics and their practical applications.",
  "BIT": "Build practical skills in information technology, programming and digital systems.",
  "BSc CSIT": "Study computer science and information technology, from algorithms to software and networks.",
  "BCA-IT": "Learn computer applications, programming and software development.",
  "BHM": "Explore hotel operations, hospitality services and management.",
  "BBA": "Learn the foundations of business, management, marketing and finance.",
  "BBM": "Develop knowledge of business management, leadership and entrepreneurship.",
  "CA": "A professional accountancy pathway covering accounting, auditing, taxation and finance.",
  "ACCA": "A professional accountancy qualification covering financial reporting, audit, tax and business.",
  "MBBS": "Study medicine and clinical practice as a pathway toward becoming a doctor.",
  "BSc Nursing": "Learn nursing science, patient care and clinical practice.",
  "BDS": "Study dentistry, oral health and clinical dental care.",
  "Pharmacy": "Explore medicines, pharmaceutical science and their safe use in healthcare.",
  "BPH": "Bachelor of Public Health: study community health, disease prevention and health promotion.",
};

window.highmyscoreProgramCategories = programCategories;
window.highmyscoreProgramSummaries = programSummaries;

})();
