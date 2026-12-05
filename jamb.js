// Usual UTME (JAMB) subject combinations. Use of English is always compulsory, so each entry lists the other three.
// "A or B" means either subject is usually accepted. Universities can differ slightly: always check the
// current JAMB brochure for the chosen university. To change a course, edit its line below.
// A course not listed here uses its faculty's usual combination. null means "the adviser confirms on WhatsApp".
window.JAMB = {
  byFaculty: {
    "Medicine and Health": ["Biology", "Chemistry", "Physics"],
    "Engineering": ["Mathematics", "Physics", "Chemistry"],
    "Computing and Technology": ["Mathematics", "Physics", "Chemistry, Biology or Economics"],
    "Sciences": ["Mathematics", "Physics", "Chemistry"],
    "Law": ["Literature in English", "Government or History", "CRS, IRS or another Arts subject"],
    "Management Sciences": ["Mathematics", "Economics", "Accounting, Commerce or Government"],
    "Social Sciences": ["Economics", "Government", "Mathematics, Geography or Literature in English"],
    "Mass Communication and Media": ["Literature in English", "Government or Economics", "Another Arts or Social Science subject"],
    "Arts and Humanities": ["Literature in English", "Government or History", "CRS, IRS or another Arts subject"],
    "Education": null,
    "Environmental Sciences": ["Mathematics", "Physics", "Chemistry, Geography or Fine Art"],
    "Agriculture": ["Chemistry", "Biology or Agricultural Science", "Mathematics or Physics"]
  },
  byCourse: {
    // Medicine and Health
    "Public Health": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Community Health": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Nutrition and Dietetics": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Health Information Management": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Environmental Health Science": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Health Education": ["Biology", "Chemistry or Physics", "Any other subject"],
    "Sports Science": ["Biology", "Chemistry or Physics", "Any other subject"],

    // Computing
    "Computer Science with Economics": ["Mathematics", "Economics", "Physics"],

    // Sciences
    "Mathematics": ["Mathematics", "Physics", "Chemistry or Economics"],
    "Applied Mathematics": ["Mathematics", "Physics", "Chemistry or Economics"],
    "Mathematics with Statistics": ["Mathematics", "Physics", "Chemistry or Economics"],
    "Statistics": ["Mathematics", "Physics or Chemistry", "Economics, Biology or Geography"],
    "Physics": ["Physics", "Mathematics", "Chemistry"],
    "Applied Physics": ["Physics", "Mathematics", "Chemistry"],
    "Physics with Electronics": ["Physics", "Mathematics", "Chemistry"],
    "Engineering Physics": ["Physics", "Mathematics", "Chemistry"],
    "Chemistry": ["Chemistry", "Mathematics", "Physics or Biology"],
    "Industrial Chemistry": ["Chemistry", "Mathematics", "Physics or Biology"],
    "Petroleum Chemistry": ["Chemistry", "Mathematics", "Physics or Biology"],
    "Biochemistry": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Microbiology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Industrial Microbiology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Biology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Botany": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Plant Biology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Zoology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Marine Biology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Marine Sciences": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Cell Biology and Genetics": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Genetics and Biotechnology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Biotechnology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Molecular Biology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Forensic Science": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Geology": ["Chemistry", "Physics", "Mathematics, Geography or Biology"],
    "Applied Geology": ["Chemistry", "Physics", "Mathematics, Geography or Biology"],
    "Geophysics": ["Physics", "Mathematics", "Chemistry or Geography"],
    "Applied Geophysics": ["Physics", "Mathematics", "Chemistry or Geography"],
    "Environmental Science": ["Biology", "Chemistry", "Geography, Physics or Mathematics"],
    "Environmental Management and Toxicology": ["Biology", "Chemistry", "Geography, Physics or Mathematics"],
    "Meteorology": ["Physics", "Mathematics", "Chemistry or Geography"],
    "Science Laboratory Technology": ["Chemistry", "Biology", "Physics or Mathematics"],

    // Law
    "Common and Islamic Law": ["Literature in English", "IRS or Arabic", "Government or History"],
    "Islamic Law (Sharia)": ["Literature in English", "IRS or Arabic", "Government or History"],

    // Management Sciences
    "Actuarial Science": ["Mathematics", "Economics", "Any other subject"],
    "Public Administration": ["Government", "Economics", "Another Arts or Social Science subject"],
    "Local Government Studies": ["Government", "Economics", "Another Arts or Social Science subject"],
    "Human Resource Management": ["Economics", "Government", "Mathematics or another Social Science subject"],
    "Employment Relations and Human Resource Management": ["Economics", "Government", "Mathematics or another Social Science subject"],
    "Industrial Relations and Personnel Management": ["Economics", "Government", "Mathematics or another Social Science subject"],
    "Hospitality and Tourism Management": ["Economics", "Geography or Government", "Any other subject"],
    "Tourism Studies": ["Economics", "Geography or Government", "Any other subject"],
    "Transport Management": ["Mathematics", "Economics", "Geography or Government"],
    "Logistics and Supply Chain Management": ["Mathematics", "Economics", "Geography or Government"],
    "Project Management Technology": ["Mathematics", "Economics", "Physics, Chemistry or Geography"],
    "Cooperative and Rural Development": ["Economics", "Mathematics", "Agricultural Science, Geography or Government"],
    "Office and Information Management": ["Economics", "Mathematics or Commerce", "Any other subject"],

    // Social Sciences
    "Economics": ["Mathematics", "Economics", "Government, Geography or Commerce"],
    "Political Science": ["Government", "Economics or History", "Literature, CRS/IRS or another Social Science subject"],
    "Political Science and Public Administration": ["Government", "Economics or History", "Literature, CRS/IRS or another Social Science subject"],
    "International Relations": ["Government", "Economics or History", "Literature, CRS/IRS or another Social Science subject"],
    "Peace and Conflict Studies": ["Government", "Economics or History", "Literature, CRS/IRS or another Social Science subject"],
    "Psychology": ["Biology", "Economics or Government", "Mathematics or another Social Science subject"],
    "Geography": ["Geography", "Mathematics or Economics", "Physics, Chemistry or Biology"],
    "Geography and Planning": ["Geography", "Mathematics or Economics", "Physics, Chemistry or Biology"],
    "Criminology and Security Studies": ["Government", "Economics", "Literature, CRS/IRS or Geography"],
    "Intelligence and Security Studies": ["Government", "Economics", "Literature, CRS/IRS or Geography"],
    "Demography and Social Statistics": ["Mathematics", "Economics", "Geography or Government"],

    // Arts and Humanities
    "French": ["French", "Literature in English", "Another Arts subject"],
    "Yoruba": ["Yoruba", "Literature in English", "Another Arts subject"],
    "Igbo": ["Igbo", "Literature in English", "Another Arts subject"],
    "Hausa": ["Hausa", "Literature in English", "Another Arts subject"],
    "Edo": ["A Nigerian language", "Literature in English", "Another Arts subject"],
    "Efik": ["A Nigerian language", "Literature in English", "Another Arts subject"],
    "Arabic": ["Arabic", "IRS", "Literature in English or History"],
    "Linguistics": ["Literature in English", "A Nigerian language or French", "Another Arts subject"],
    "Linguistics and African Languages": ["Literature in English", "A Nigerian language", "Another Arts subject"],
    "History and International Studies": ["History or Government", "Literature in English", "Another Arts or Social Science subject"],
    "History and Strategic Studies": ["History or Government", "Literature in English", "Another Arts or Social Science subject"],
    "Religious Studies": ["CRS or IRS", "Literature in English", "Another Arts subject"],
    "Christian Religious Studies": ["CRS", "Literature in English", "Another Arts subject"],
    "Islamic Studies": ["IRS", "Arabic or Literature in English", "Another Arts subject"],
    "Music": ["Music", "Literature in English", "Another Arts subject"],
    "Fine and Applied Arts": ["Fine Art", "Literature in English or another Arts subject", "Any other subject"],
    "Fine Arts": ["Fine Art", "Literature in English or another Arts subject", "Any other subject"],
    "Visual Arts": ["Fine Art", "Literature in English or another Arts subject", "Any other subject"],
    "Creative Arts": ["Fine Art or Music", "Literature in English", "Another Arts subject"],
    "Archaeology": ["History or Geography", "Literature in English or Government", "Any other subject"],
    "Archaeology and Tourism": ["History or Geography", "Literature in English or Government", "Any other subject"],

    // Education (by teaching subject)
    "Education and Accounting": ["Mathematics", "Economics", "Accounting or Commerce"],
    "Education and Biology": ["Biology", "Chemistry", "Physics or Mathematics"],
    "Education and Chemistry": ["Chemistry", "Biology or Physics", "Mathematics"],
    "Education and Computer Science": ["Mathematics", "Physics", "Chemistry or Economics"],
    "Education and Economics": ["Economics", "Mathematics", "Government or Commerce"],
    "Education and English": ["Literature in English", "Government or History", "CRS, IRS or another Arts subject"],
    "Education and French": ["French", "Literature in English", "Another Arts subject"],
    "Education and Geography": ["Geography", "Economics or Mathematics", "Any other subject"],
    "Education and History": ["History", "Government or Literature in English", "Any other subject"],
    "Education and Mathematics": ["Mathematics", "Physics", "Chemistry or Economics"],
    "Education and Physics": ["Physics", "Mathematics", "Chemistry"],
    "Education and Political Science": ["Government", "Economics or History", "Another Arts or Social Science subject"],
    "Education and Yoruba": ["Yoruba", "Literature in English", "Another Arts subject"],
    "Education and Christian Religious Studies": ["CRS", "Literature in English", "Another Arts subject"],
    "Education and Islamic Studies": ["IRS", "Arabic or Literature in English", "Another Arts subject"],
    "Education and Integrated Science": ["Biology", "Chemistry", "Physics"],
    "Education and Social Studies": ["Government", "Economics or Geography", "Another Social Science subject"],
    "Agricultural Science Education": ["Agricultural Science", "Chemistry", "Biology or Physics"],
    "Fine Arts Education": ["Fine Art", "Literature in English or another Arts subject", "Any other subject"],
    "Music Education": ["Music", "Literature in English", "Another Arts subject"],
    "Home Economics Education": ["Biology", "Chemistry", "Home Economics or any other subject"],
    "Business Education": ["Economics", "Commerce or Accounting", "Mathematics or any other subject"],
    "Technical Education": ["Mathematics", "Physics", "Chemistry or Technical Drawing"],
    "Human Kinetics": ["Biology", "Chemistry or Physics", "Any other subject"],
    "Physical and Health Education": ["Biology", "Chemistry or Physics", "Any other subject"],

    // Environmental Sciences
    "Architecture": ["Mathematics", "Physics", "Chemistry, Geography, Fine Art or Biology"],
    "Estate Management": ["Mathematics", "Economics", "Geography, Physics or Chemistry"],
    "Quantity Surveying": ["Mathematics", "Physics", "Chemistry, Geography or Economics"],
    "Building": ["Mathematics", "Physics", "Chemistry"],
    "Building Technology": ["Mathematics", "Physics", "Chemistry"],
    "Construction Management": ["Mathematics", "Physics", "Chemistry"],
    "Urban and Regional Planning": ["Mathematics", "Geography", "Economics, Physics or Chemistry"],
    "Surveying and Geoinformatics": ["Mathematics", "Physics", "Chemistry or Geography"],
    "Industrial Design": ["Mathematics", "Fine Art", "Physics or Chemistry"],
    "Interior Design": ["Fine Art", "Mathematics", "Any other subject"],
    "Landscape Architecture": ["Mathematics", "Biology or Geography", "Physics or Chemistry"],

    // Agriculture
    "Agricultural Economics": ["Chemistry", "Biology or Agricultural Science", "Mathematics or Economics"],
    "Agricultural Extension and Rural Development": ["Chemistry", "Biology or Agricultural Science", "Mathematics or Economics"],
    "Agricultural Economics and Extension": ["Chemistry", "Biology or Agricultural Science", "Mathematics or Economics"],
    "Agribusiness": ["Chemistry", "Biology or Agricultural Science", "Mathematics or Economics"],
    "Food Science and Technology": ["Chemistry", "Biology or Agricultural Science", "Physics or Mathematics"],
    "Home Economics": ["Chemistry or Biology", "Home Economics or Agricultural Science", "Any other science subject"],
    "Water Resources Management and Agrometeorology": ["Chemistry", "Physics or Mathematics", "Biology, Agricultural Science or Geography"]
  }
};

window.jambFor = function (course, faculty) {
  if (Object.prototype.hasOwnProperty.call(window.JAMB.byCourse, course)) return window.JAMB.byCourse[course];
  if (Object.prototype.hasOwnProperty.call(window.JAMB.byFaculty, faculty)) return window.JAMB.byFaculty[faculty];
  return null;
};
