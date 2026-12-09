// Undergraduate courses offered across major Nigerian universities:
// UNILAG, OAU, LASU, LASUSTECH, UI, UNN, ABU, UNIBEN, FUTA, FUNAAB, Covenant, UNILORIN and others.
// Grouped by faculty. Each faculty has a colour used on the page and in the 3D scene.
// To add a course, add it to the right list inside the quotes.
window.COURSE_GROUPS = [
  {
    faculty: "Not sure yet",
    color: "#8A9B95",
    courses: ["I'm not sure yet, please help me choose"]
  },
  {
    faculty: "Medicine and Health",
    color: "#C2414B",
    courses: [
      "Medicine and Surgery", "Dentistry", "Nursing Science", "Pharmacy", "Physiotherapy",
      "Medical Laboratory Science", "Radiography and Radiation Science", "Anatomy", "Physiology",
      "Pharmacology", "Medical Biochemistry", "Public Health", "Community Health", "Optometry",
      "Nutrition and Dietetics", "Health Information Management", "Environmental Health Science",
      "Medical Rehabilitation", "Occupational Therapy", "Prosthetics and Orthotics",
      "Dental Technology", "Dental Therapy", "Biomedical Technology", "Health Education",
      "Sports Science", "Veterinary Medicine"
    ]
  },
  {
    faculty: "Engineering",
    color: "#D97A1E",
    courses: [
      "Computer Engineering", "Electrical and Electronics Engineering", "Electronic and Computer Engineering",
      "Electrical Engineering", "Telecommunication Engineering", "Information and Communication Engineering",
      "Mechanical Engineering", "Civil Engineering", "Structural Engineering", "Chemical Engineering",
      "Chemical and Petroleum Engineering", "Petroleum Engineering", "Petroleum and Gas Engineering",
      "Gas Engineering", "Biomedical Engineering", "Systems Engineering",
      "Metallurgical and Materials Engineering", "Materials Science and Engineering", "Mining Engineering",
      "Agricultural Engineering", "Agricultural and Biosystems Engineering", "Aerospace Engineering",
      "Automotive Engineering", "Mechatronics Engineering", "Marine Engineering", "Naval Architecture", "Artificial Intelligence Engineering", "Robotics Engineering", "Aeronautical Engineering",
      "Industrial and Production Engineering", "Production Engineering", "Environmental Engineering",
      "Water Resources and Environmental Engineering", "Polymer and Textile Engineering",
      "Wood Products Engineering", "Food Engineering"
    ]
  },
  {
    faculty: "Computing and Technology",
    color: "#2F6FDB",
    courses: [
      "Computer Science", "Software Engineering", "Cybersecurity", "Information Technology",
      "Information Systems", "Information and Communication Technology", "Data Science",
      "Artificial Intelligence", "Computer Science with Economics", "Computer Science with Mathematics",
      "Computer Information Systems"
    ]
  },
  {
    faculty: "Sciences",
    color: "#7A4FD1",
    courses: [
      "Mathematics", "Applied Mathematics", "Mathematics with Statistics", "Statistics",
      "Physics", "Applied Physics", "Physics with Electronics", "Engineering Physics",
      "Chemistry", "Industrial Chemistry", "Petroleum Chemistry", "Biochemistry",
      "Microbiology", "Industrial Microbiology", "Biology", "Botany", "Plant Biology", "Zoology",
      "Marine Biology", "Marine Sciences", "Cell Biology and Genetics", "Genetics and Biotechnology",
      "Biotechnology", "Molecular Biology", "Geology", "Applied Geology", "Geophysics",
      "Applied Geophysics", "Environmental Science", "Environmental Management and Toxicology",
      "Meteorology", "Science Laboratory Technology", "Forensic Science"
    ]
  },
  {
    faculty: "Law",
    color: "#7B1E3A",
    courses: ["Law", "Common and Islamic Law", "Islamic Law (Sharia)", "Civil Law"]
  },
  {
    faculty: "Management Sciences",
    color: "#1E7A5F",
    courses: [
      "Accounting", "Accounting and Finance", "Banking and Finance", "Finance", "Taxation",
      "Business Administration", "Business Management", "Marketing", "Insurance", "Actuarial Science",
      "Human Resource Management", "Employment Relations and Human Resource Management",
      "Industrial Relations and Personnel Management", "Entrepreneurship", "Public Administration",
      "Local Government Studies", "Hospitality and Tourism Management", "Tourism Studies",
      "Transport Management", "Logistics and Supply Chain Management", "Purchasing and Supply",
      "Office and Information Management", "Project Management Technology",
      "Cooperative and Rural Development", "Management and Accounting"
    ]
  },
  {
    faculty: "Social Sciences",
    color: "#B8860B",
    courses: [
      "Economics", "Political Science", "Political Science and Public Administration",
      "International Relations", "Sociology", "Anthropology", "Sociology and Anthropology", "Psychology",
      "Geography", "Geography and Planning", "Criminology and Security Studies",
      "Intelligence and Security Studies", "Social Work", "Demography and Social Statistics",
      "Peace and Conflict Studies", "Development Studies"
    ]
  },
  {
    faculty: "Mass Communication and Media",
    color: "#D1478F",
    courses: [
      "Mass Communication", "Journalism and Media Studies", "Broadcasting",
      "Public Relations and Advertising", "Film and Multimedia Studies", "Communication and Language Arts"
    ]
  },
  {
    faculty: "Arts and Humanities",
    color: "#5C6BC0",
    courses: [
      "English", "English Language", "Literature in English", "English and Literary Studies",
      "History and International Studies", "History and Strategic Studies", "Philosophy",
      "Linguistics", "Linguistics and African Languages", "French", "German", "Portuguese", "Russian",
      "Chinese Studies", "Arabic", "Yoruba", "Igbo", "Hausa", "Edo", "Efik", "Classics",
      "Religious Studies", "Christian Religious Studies", "Islamic Studies", "Theatre Arts",
      "Dramatic Arts", "Performing Arts", "Music", "Fine and Applied Arts", "Fine Arts",
      "Creative Arts", "Visual Arts", "Archaeology", "Archaeology and Tourism", "Arts Administration"
    ]
  },
  {
    faculty: "Education",
    color: "#0E8A8A",
    courses: [
      "Education and Accounting", "Education and Biology", "Education and Chemistry",
      "Education and Computer Science", "Education and Economics", "Education and English",
      "Education and French", "Education and Geography", "Education and History",
      "Education and Mathematics", "Education and Physics", "Education and Political Science",
      "Education and Yoruba", "Education and Christian Religious Studies", "Education and Islamic Studies",
      "Education and Integrated Science", "Education and Social Studies", "Agricultural Science Education",
      "Fine Arts Education", "Music Education", "Home Economics Education", "Business Education",
      "Technical Education", "Vocational Education", "Educational Technology", "Educational Management",
      "Guidance and Counselling", "Early Childhood Education", "Primary Education", "Adult Education",
      "Special Education", "Human Kinetics", "Physical and Health Education",
      "Library and Information Science"
    ]
  },
  {
    faculty: "Environmental Sciences",
    color: "#6D7F2A",
    courses: [
      "Architecture", "Estate Management", "Quantity Surveying", "Building", "Building Technology",
      "Construction Management", "Urban and Regional Planning", "Surveying and Geoinformatics",
      "Industrial Design", "Interior Design", "Landscape Architecture"
    ]
  },
  {
    faculty: "Agriculture",
    color: "#3F8F3A",
    courses: [
      "Agriculture", "Agricultural Economics", "Agricultural Extension and Rural Development",
      "Agricultural Economics and Extension", "Agribusiness", "Agronomy", "Animal Science",
      "Animal Production and Health", "Crop Science", "Crop Production and Protection", "Horticulture",
      "Plant Science", "Soil Science", "Food Science and Technology", "Forestry and Wildlife Management",
      "Wildlife and Ecotourism Management", "Fisheries and Aquaculture", "Home Economics",
      "Water Resources Management and Agrometeorology"
    ]
  }
];

// Other words students type for a course (lowercase, no spaces), so search still finds it.
window.COURSE_ALIASES = {
  "Cybersecurity": ["cybersecurity", "cyber", "security", "ethicalhacking", "hacking"],
  "Artificial Intelligence": ["ai", "artificialintelligence", "machinelearning", "ml"],
  "Artificial Intelligence Engineering": ["ai", "aiengineering", "artificialintelligence", "machinelearning", "ml"],
  "Robotics Engineering": ["robot", "robotics", "automation"],
  "Data Science": ["data", "analytics", "dataanalysis"],
  "Computer Science": ["cs", "compsci", "coding", "programming", "tech"],
  "Software Engineering": ["coding", "programming", "softwaredev", "developer"],
  "Information Technology": ["it", "ict"],
  "Medicine and Surgery": ["mbbs", "medicine", "doctor", "medical"],
  "Nursing Science": ["nurse", "nursing", "bnsc"],
  "Pharmacy": ["pharm", "pharmd", "pharmacist"],
  "Dentistry": ["dental", "dentist", "bds"],
  "Medical Laboratory Science": ["mls", "medlab", "lab"],
  "Law": ["lawyer", "llb", "legal"],
  "Mass Communication": ["masscomm", "masscom", "journalism", "media"],
  "Accounting": ["accountancy", "accountant"],
  "Electrical and Electronics Engineering": ["eee", "electrical", "electronics"],
  "Mechanical Engineering": ["mech"],
  "Petroleum and Gas Engineering": ["petroleum", "oilandgas"],
  "Aeronautical Engineering": ["aero", "aviation", "aircraft"],
  "Architecture": ["architect"],
  "Economics": ["econs", "econ"],
  "Political Science": ["polsci", "politics"],
  "International Relations": ["ir", "diplomacy"],
  "Business Administration": ["bizadmin", "businessadmin", "business"],
  "Psychology": ["psych"],
  "Microbiology": ["micro"],
  "Biochemistry": ["biochem"],
  "Physiotherapy": ["physio"],
  "Radiography and Radiation Science": ["radiography", "xray"],
  "Veterinary Medicine": ["vet", "dvm"],
  "Theatre Arts": ["drama", "acting"],
  "Fine and Applied Arts": ["art", "arts", "design"],
  "Estate Management": ["realestate", "estate"],
  "Guidance and Counselling": ["counselling", "counseling"]
};
