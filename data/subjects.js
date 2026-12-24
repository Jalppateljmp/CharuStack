/* =====================================================================
   CharuStack — Central Subject Configuration
   2nd Semester College Study Portal · CHARUSAT · 26CE064

   To plug in a future subject:
   1. Place its static site folder inside `subjects/<id>/` (with index.html).
   2. Change `status` from "coming-soon" to "active".
   3. Set `moduleUrl` to `"subjects/<id>/index.html"`.
   4. (Optional) Add `localStorageKey` & `totalCounts` for live card stats.
   ===================================================================== */
window.CHARUSTACK_CONFIG = {
  brand: {
    name: "CharuStack",
    mark: "SEM // 02",
    semesterTitle: "2nd Semester Study Portal",
    subtitle: "Six core courses, structured by theory lectures and practical labs. Open the active OOP hub or jump to any subject workspace.",
    university: "CHARUSAT",
    rollNo: "26CE064",
    author: "Jalp Patel"
  },

  subjects: [
    {
      id: "msud104",
      code: "MSUD104",
      shortName: "MC II (T)",
      fullName: "Mathematics for Computing-II",
      components: ["theory"],
      componentLabel: "Theory",
      status: "coming-soon",
      accent: "#F59E0B",
      accentSoft: "rgba(245, 158, 11, 0.12)",
      accentBorder: "rgba(245, 158, 11, 0.30)",
      moduleUrl: null,
      icon: "sigma",
      scheduledNote: "Theory syllabus, lecture notes, solved examples, and exam revision sheets will be added soon."
    },
    {
      id: "oop",
      code: "CEUC104",
      shortName: "OOP",
      fullName: "Object Oriented Programming",
      components: ["theory", "practical"],
      componentLabel: "Theory & Practical",
      status: "active",
      accent: "#C8FF00",
      accentSoft: "rgba(200, 255, 0, 0.11)",
      accentBorder: "rgba(200, 255, 0, 0.34)",
      moduleUrl: "subjects/oop/index.html",
      embedQuery: "?embed=1",
      localStorageKey: "ceue203_java_oop_hub_v1",
      stats: {
        units: 7,
        topics: 49,
        practicals: 14,
        quizzes: 98
      },
      icon: "code",
      description: "OOPs With JAVA — 7 theory units, 98 instant MCQ quizzes, 6 diagrams, 3 mini-labs & 14 MiniBank practicals."
    },
    {
      id: "meud101",
      code: "MEUD101",
      shortName: "EOE",
      fullName: "Elements of Engineering",
      components: ["theory", "practical"],
      componentLabel: "Theory & Practical",
      status: "coming-soon",
      accent: "#E07A5F",
      accentSoft: "rgba(224, 122, 95, 0.12)",
      accentBorder: "rgba(224, 122, 95, 0.30)",
      moduleUrl: null,
      icon: "compass",
      scheduledNote: "Theory notes, diagrams, and practical lab files will be added soon."
    },
    {
      id: "cluv101",
      code: "CLUV101",
      shortName: "ES",
      fullName: "Environmental Sciences",
      components: ["practical"],
      componentLabel: "Practical Only",
      status: "coming-soon",
      accent: "#34D399",
      accentSoft: "rgba(52, 211, 153, 0.12)",
      accentBorder: "rgba(52, 211, 153, 0.30)",
      moduleUrl: null,
      icon: "leaf",
      scheduledNote: "Practical assignments, lab submissions, and field reference files will be added soon."
    },
    {
      id: "csuc102",
      code: "CSUC102",
      shortName: "DE",
      fullName: "Digital Electronics",
      components: ["theory", "practical"],
      componentLabel: "Theory & Practical",
      status: "coming-soon",
      accent: "#38BDF8",
      accentSoft: "rgba(56, 189, 248, 0.12)",
      accentBorder: "rgba(56, 189, 248, 0.30)",
      moduleUrl: null,
      icon: "cpu",
      scheduledNote: "Logic gate notes, circuit theory, K-map references, and practical lab files will be added soon."
    },
    {
      id: "itus103",
      code: "ITUS103",
      shortName: "FDM",
      fullName: "Fundamentals of Data Management",
      components: ["practical"],
      componentLabel: "Practical Only",
      status: "coming-soon",
      accent: "#F472B6",
      accentSoft: "rgba(244, 114, 182, 0.12)",
      accentBorder: "rgba(244, 114, 182, 0.30)",
      moduleUrl: null,
      icon: "database",
      scheduledNote: "SQL practicals, schema labs, query sheets, and submission files will be added soon."
    }
  ]
};
