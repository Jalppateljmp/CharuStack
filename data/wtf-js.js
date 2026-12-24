/* =====================================================================
   CharuStack — WTF JavaScript Fundamentals (All 44 Real Course Modules)
   Generated verbatim from Sem-1/WTF/JavaScript/JavaScript_Fundamentals_Modules
   ===================================================================== */
window.WTF_JS_MODULES = [
  {
    "id": "01_javascript_introduction",
    "number": 1,
    "title": "Introduction to JavaScript",
    "category": "Basics",
    "definition": "JavaScript is a programming language primarily used to make websites interactive. It also runs on servers, mobile applications, desktop applications, games and development tools.",
    "whyLearn": "JavaScript is one of the three core web technologies: HTML structures content, CSS styles content and JavaScript adds behavior.",
    "technical": "A browser contains a JavaScript engine that executes the language. The browser also provides APIs such as the DOM, timers and events; those APIs are not the core language itself.",
    "studentHub": "StudentHub uses JavaScript for buttons, menus, sliders, forms, notifications, modal popups and theme switching.",
    "howToRun": "Run `node example.js` for the console example. Open `index.html` in a browser for the button example.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "browser-example.js",
        "lang": "js",
        "code": "\"use strict\";\n\n// Select the HTML button.\nconst helloButton = document.querySelector(\"#helloButton\");\n\n// Required-element validation prevents a null-method error.\nif (!helloButton) {\n    throw new Error(\"The hello button was not found.\");\n}\n\n// The browser calls this callback after the user clicks.\nhelloButton.addEventListener(\"click\", function sayHello() {\n    alert(\"Hello, World!\");\n});"
      },
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 01: Introduction to JavaScript\n================================================================================\n\nDEFINITION\n----------\nJavaScript is a programming language primarily used to make websites interactive. It also runs on servers, mobile applications, desktop applications, games and development tools.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nA browser contains a JavaScript engine that executes the language. The browser also provides APIs such as the DOM, timers and events; those APIs are not the core language itself.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub uses JavaScript for buttons, menus, sliders, forms, notifications, modal popups and theme switching.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\n// A function groups reusable behavior.\nfunction sayHello() {\n    const message = \"Hello, StudentHub!\";\n    console.log(message);\n    return message;\n}\n\n// Calling the function executes its body.\nconst returnedMessage = sayHello();\nconsole.log(\"Returned value:\", returnedMessage);\n\n/* EXPECTED OUTPUT\nHello, StudentHub!\nReturned value: Hello, StudentHub!\n*/"
      },
      {
        "name": "index.html",
        "lang": "html",
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <title>JavaScript Introduction</title>\n</head>\n<body>\n    <h1>JavaScript Introduction</h1>\n    <button id=\"helloButton\" type=\"button\">Click Me</button>\n    <script src=\"browser-example.js\"></script>\n</body>\n</html>"
      }
    ]
  },
  {
    "id": "02_runtime_engine_execution",
    "number": 2,
    "title": "Runtime, JavaScript Engine and Execution",
    "category": "Basics",
    "definition": "A runtime is the environment in which JavaScript executes. A browser is the frontend runtime; Node.js is a server-side runtime.",
    "whyLearn": "It explains why browser objects such as document are available in a webpage but not in a normal Node.js process.",
    "technical": "Modern engines parse source code, generate executable representations and optimize hot code. JavaScript normally executes one statement at a time on the main thread and tracks active calls on a call stack.",
    "studentHub": "StudentHub interface code runs in the browser runtime and uses browser APIs after the JavaScript engine evaluates the program.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 02: Runtime, JavaScript Engine and Execution\n================================================================================\n\nDEFINITION\n----------\nA runtime is the environment in which JavaScript executes. A browser is the frontend runtime; Node.js is a server-side runtime.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nModern engines parse source code, generate executable representations and optimize hot code. JavaScript normally executes one statement at a time on the main thread and tracks active calls on a call stack.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub interface code runs in the browser runtime and uses browser APIs after the JavaScript engine evaluates the program.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconsole.log(\"1. Global code starts\");\n\nfunction firstFunction() {\n    console.log(\"2. firstFunction starts\");\n    secondFunction();\n    console.log(\"4. firstFunction ends\");\n}\n\nfunction secondFunction() {\n    console.log(\"3. secondFunction executes\");\n}\n\nfirstFunction();\nconsole.log(\"5. Global code ends\");\n\n/* Conceptual call stack at the deepest point:\nsecondFunction()\nfirstFunction()\nglobal execution context\n*/"
      }
    ]
  },
  {
    "id": "03_adding_javascript_to_html",
    "number": 3,
    "title": "Adding JavaScript to HTML",
    "category": "Basics",
    "definition": "JavaScript can be added inline, inside an internal script element or through an external JavaScript file.",
    "whyLearn": "Students should recognize every approach but normally prefer external files for reuse and maintainability.",
    "technical": "Inline handlers mix behavior with markup. Internal scripts suit tiny demonstrations. External scripts support caching and clear separation. The defer attribute allows HTML parsing to finish before execution.",
    "studentHub": "StudentHub should progress from one external script file to focused files such as faq.js, modal.js and slider.js.",
    "howToRun": "Open `index.html` in a browser and inspect Developer Tools → Console.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 03: Adding JavaScript to HTML\n================================================================================\n\nDEFINITION\n----------\nJavaScript can be added inline, inside an internal script element or through an external JavaScript file.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nInline handlers mix behavior with markup. Internal scripts suit tiny demonstrations. External scripts support caching and clear separation. The defer attribute allows HTML parsing to finish before execution.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub should progress from one external script file to focused files such as faq.js, modal.js and slider.js.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\n/* This file is loaded by index.html with defer.\nThe browser can download it while parsing HTML and execute it after parsing. */\nconsole.log(\"External StudentHub JavaScript loaded successfully.\");"
      },
      {
        "name": "index.html",
        "lang": "html",
        "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n    <meta charset=\"UTF-8\">\n    <title>Adding JavaScript</title>\n    <script src=\"example.js\" defer></script>\n</head>\n<body>\n    <h1>StudentHub</h1>\n    <button type=\"button\" onclick=\"console.log('Inline example')\">Inline example</button>\n    <script>\n        console.log(\"Internal JavaScript example\");\n    </script>\n</body>\n</html>"
      }
    ]
  },
  {
    "id": "04_syntax_statements_expressions_comments",
    "number": 4,
    "title": "Syntax, Statements, Expressions and Comments",
    "category": "Basics",
    "definition": "An expression produces a value. A statement performs an action. A block groups statements. Comments document reasoning without executing.",
    "whyLearn": "This distinction helps students read and explain programs accurately.",
    "technical": "The expression 10 + 20 produces 30. The declaration const total = 10 + 20; is a statement containing that expression.",
    "studentHub": "StudentHub uses expressions for labels and calculations, and statements for declarations, conditions, loops and calls.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 04: Syntax, Statements, Expressions and Comments\n================================================================================\n\nDEFINITION\n----------\nAn expression produces a value. A statement performs an action. A block groups statements. Comments document reasoning without executing.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nThe expression 10 + 20 produces 30. The declaration const total = 10 + 20; is a statement containing that expression.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub uses expressions for labels and calculations, and statements for declarations, conditions, loops and calls.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\n// Expression 10 + 20 produces a value; the full line is a declaration statement.\nconst total = 10 + 20;\nconsole.log(\"Total:\", total);\n\n// A block groups multiple statements.\nif (total > 20) {\n    console.log(\"The total is greater than 20.\");\n}\n\n/* Good comments explain WHY, not merely repeat visible syntax. */"
      }
    ]
  },
  {
    "id": "05_variables_let_const_var",
    "number": 5,
    "title": "Variables: const, let and var",
    "category": "Basics",
    "definition": "A variable is a named binding to a value. const prevents reassignment, let allows reassignment and var is older function-scoped syntax.",
    "whyLearn": "Correct declaration choice makes state change explicit and reduces accidental bugs.",
    "technical": "const protects the binding, not the internal properties of an object. let and const are block-scoped. var is function-scoped and allows redeclaration.",
    "studentHub": "Use const for element references and fixed settings; use let for currentSlideIndex or isMenuOpen.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 05: Variables: const, let and var\n================================================================================\n\nDEFINITION\n----------\nA variable is a named binding to a value. const prevents reassignment, let allows reassignment and var is older function-scoped syntax.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nconst protects the binding, not the internal properties of an object. let and const are block-scoped. var is function-scoped and allows redeclaration.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse const for element references and fixed settings; use let for currentSlideIndex or isMenuOpen.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst portalName = \"StudentHub\";\nlet unreadCount = 2;\nunreadCount = unreadCount + 1;\n\n// const object properties can change while the binding remains the same.\nconst student = { name: \"Aarav\", isOnline: true };\nstudent.isOnline = false;\n\nconst portalName = \"StudentHub-1\";\n\nconsole.log(portalName);\nconsole.log(\"Unread notifications:\", unreadCount);\nconsole.log(student);"
      }
    ]
  },
  {
    "id": "06_variable_naming",
    "number": 6,
    "title": "Variable Naming and Constants",
    "category": "Basics",
    "definition": "Identifiers name variables, functions, parameters and other program entities. Clear names communicate purpose.",
    "whyLearn": "Good names make code easier to teach, debug and maintain.",
    "technical": "Identifiers are case-sensitive and cannot start with a digit or use reserved keywords. camelCase is common for variables/functions; UPPER_SNAKE_CASE is common for fixed configuration.",
    "studentHub": "Use names such as currentSlideIndex, notificationMessage, isDarkTheme and AUTO_HIDE_DELAY_MS.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 06: Variable Naming and Constants\n================================================================================\n\nDEFINITION\n----------\nIdentifiers name variables, functions, parameters and other program entities. Clear names communicate purpose.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nIdentifiers are case-sensitive and cannot start with a digit or use reserved keywords. camelCase is common for variables/functions; UPPER_SNAKE_CASE is common for fixed configuration.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse names such as currentSlideIndex, notificationMessage, isDarkTheme and AUTO_HIDE_DELAY_MS.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst studentName = \"Aarav\";\nlet currentSlideIndex = 0;\nconst isDarkTheme = false;\nconst MAX_NOTIFICATIONS = 10;\nconst AUTO_HIDE_DELAY_MS = 3000;\n\nconst isLoggedIn = true;\nconst hasUnreadMessages = false;\nconst canEditProfile = true;\n\nconsole.log({\n    studentName,\n    currentSlideIndex,\n    isDarkTheme,\n    MAX_NOTIFICATIONS,\n    AUTO_HIDE_DELAY_MS,\n    isLoggedIn,\n    hasUnreadMessages,\n    canEditProfile\n});"
      }
    ]
  },
  {
    "id": "07_data_types_overview",
    "number": 7,
    "title": "JavaScript Data Types",
    "category": "Basics",
    "definition": "Primitive types are string, number, bigint, boolean, undefined, null and symbol. Objects, arrays and functions are reference values.",
    "whyLearn": "Data type affects valid operations, copying, comparison and mutation.",
    "technical": "JavaScript is dynamically typed: the current value has a type and a let binding can later hold another type.",
    "studentHub": "StudentHub uses strings for messages, numbers for indexes, booleans for state, arrays for collections and objects for records.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 07: JavaScript Data Types\n================================================================================\n\nDEFINITION\n----------\nPrimitive types are string, number, bigint, boolean, undefined, null and symbol. Objects, arrays and functions are reference values.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nJavaScript is dynamically typed: the current value has a type and a let binding can later hold another type.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub uses strings for messages, numbers for indexes, booleans for state, arrays for collections and objects for records.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst title = \"StudentHub\";             // string\nconst notificationCount = 3;            // number\nconst veryLargeId = 9007199254740993n;  // bigint\nconst isOnline = true;                  // boolean\nlet selectedNotice;                     // undefined\nconst activeModal = null;               // null\nconst internalKey = Symbol(\"key\");     // symbol\nconst notice = { title: \"Exam\" };      // object\nconst courses = [\"HTML\", \"CSS\"];      // array object\nconst showNotice = function () {};      // function\n\nconsole.log(typeof title);\nconsole.log(typeof notificationCount);\nconsole.log(typeof veryLargeId);\nconsole.log(typeof isOnline);\nconsole.log(typeof selectedNotice);\nconsole.log(typeof activeModal); // Historical result: \"object\"\nconsole.log(typeof internalKey);\nconsole.log(typeof notice);\nconsole.log(Array.isArray(courses));\nconsole.log(typeof showNotice);"
      }
    ]
  },
  {
    "id": "08_strings_template_literals",
    "number": 8,
    "title": "Strings and Template Literals",
    "category": "Basics",
    "definition": "A string represents text. Template literals use backticks and embed expressions with ${...}.",
    "whyLearn": "StudentHub displays names, notifications, labels and status messages.",
    "technical": "Strings are immutable. Methods such as trim, slice, replace, includes and split return new values.",
    "studentHub": "Use template literals to create readable StudentHub messages.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 08: Strings and Template Literals\n================================================================================\n\nDEFINITION\n----------\nA string represents text. Template literals use backticks and embed expressions with ${...}.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nStrings are immutable. Methods such as trim, slice, replace, includes and split return new values.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse template literals to create readable StudentHub messages.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst rawName = \"   Aarav Patel   \";\nconst cleanName = rawName.trim();\nconst course = \"JavaScript\";\n\nconst welcomeMessage = `Welcome, ${cleanName}. You are learning ${course}.`;\n\nconsole.log(welcomeMessage);\nconsole.log(\"Uppercase:\", cleanName.toUpperCase());\nconsole.log(\"Contains Patel:\", cleanName.includes(\"Patel\"));\nconsole.log(\"First name:\", cleanName.split(\" \")[0]);\nconsole.log(\"Course prefix:\", course.slice(0, 4));\n\n// Strings cannot be modified character-by-character in place."
      }
    ]
  },
  {
    "id": "09_numbers_math_precision_parsing",
    "number": 9,
    "title": "Numbers, Precision and Parsing",
    "category": "Basics",
    "definition": "JavaScript uses number for most integer and decimal calculations and follows IEEE 754 double-precision floating-point representation.",
    "whyLearn": "Students must convert form-like strings and understand floating-point precision.",
    "technical": "Many decimal fractions cannot be represented exactly in binary. Number, parseInt, parseFloat, Number.isNaN and toFixed are common tools.",
    "studentHub": "StudentHub may calculate marks, attendance, unread counts and slider positions.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 09: Numbers, Precision and Parsing\n================================================================================\n\nDEFINITION\n----------\nJavaScript uses number for most integer and decimal calculations and follows IEEE 754 double-precision floating-point representation.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nMany decimal fractions cannot be represented exactly in binary. Number, parseInt, parseFloat, Number.isNaN and toFixed are common tools.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub may calculate marks, attendance, unread counts and slider positions.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst obtainedMarks = 420;\nconst totalMarks = 500;\nconst percentage = (obtainedMarks / totalMarks) * 100;\n\nconsole.log(\"Percentage:\", percentage);\nconsole.log(\"Formatted:\", percentage.toFixed(2)); // string\nconsole.log(\"0.1 + 0.2 =\", 0.1 + 0.2);\n\nconst count = Number(\"25\");\nconsole.log(\"Converted count:\", count, typeof count);\nconsole.log(parseInt(\"25px\", 10));\nconsole.log(parseFloat(\"99.5kg\"));\n\nconst invalid = Number(\"StudentHub\");\nconsole.log(\"Invalid conversion:\", invalid);\nconsole.log(\"Is NaN:\", Number.isNaN(invalid));"
      }
    ]
  },
  {
    "id": "10_booleans",
    "number": 10,
    "title": "Boolean Values",
    "category": "Basics",
    "definition": "A Boolean represents true or false and commonly records or derives application state.",
    "whyLearn": "Interactive interfaces depend on open/closed, visible/hidden and enabled/disabled state.",
    "technical": "Comparisons produce booleans. Logical NOT reverses Boolean interpretation. Boolean(value) performs explicit conversion.",
    "studentHub": "StudentHub can use isMenuOpen, isDarkTheme, hasUnreadMessages and isModalOpen.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 10: Boolean Values\n================================================================================\n\nDEFINITION\n----------\nA Boolean represents true or false and commonly records or derives application state.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nComparisons produce booleans. Logical NOT reverses Boolean interpretation. Boolean(value) performs explicit conversion.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can use isMenuOpen, isDarkTheme, hasUnreadMessages and isModalOpen.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst unreadCount = 3;\nconst hasUnreadMessages = unreadCount > 0;\nlet isMenuOpen = false;\n\nconsole.log(\"Has unread messages:\", hasUnreadMessages);\nconsole.log(\"Menu open:\", isMenuOpen);\n\nisMenuOpen = !isMenuOpen;\nconsole.log(\"After toggle:\", isMenuOpen);\nconsole.log(Boolean(\"StudentHub\"));\nconsole.log(Boolean(\"\"));"
      }
    ]
  },
  {
    "id": "11_undefined_null_typeof",
    "number": 11,
    "title": "undefined, null and typeof",
    "category": "Basics",
    "definition": "undefined usually means not assigned or missing. null usually represents an intentionally empty value.",
    "whyLearn": "DOM selectors may return null, missing object properties return undefined and functions without return statements return undefined.",
    "technical": "typeof null returns object because of historical behavior; test null with strict equality.",
    "studentHub": "StudentHub may initialize selectedNotice to null until the user chooses one.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 11: undefined, null and typeof\n================================================================================\n\nDEFINITION\n----------\nundefined usually means not assigned or missing. null usually represents an intentionally empty value.\n\nTECHNICAL UNDERSTANDING\n-----------------------\ntypeof null returns object because of historical behavior; test null with strict equality.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub may initialize selectedNotice to null until the user chooses one.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nlet selectedCourse;\nconsole.log(\"selectedCourse:\", selectedCourse);\n\nconst student = { name: \"Aarav\" };\nconsole.log(\"student.email:\", student.email);\n\nlet selectedNotice = null;\nconsole.log(\"selectedNotice:\", selectedNotice);\nconsole.log(\"typeof undefined:\", typeof undefined);\nconsole.log(\"typeof null:\", typeof null);\n\nif (selectedNotice === null) {\n    console.log(\"No notice is selected.\");\n}\n\nfunction displayMessage() {\n    console.log(\"Message displayed.\");\n}\n\nconsole.log(\"Function return:\", displayMessage());"
      }
    ]
  },
  {
    "id": "12_primitive_reference_memory",
    "number": 12,
    "title": "Primitive and Reference Behavior",
    "category": "Basics",
    "definition": "Primitive values are copied by value. Objects, arrays and functions are shared through references.",
    "whyLearn": "Students must understand why changing an object through one variable can affect another variable.",
    "technical": "A conceptual stack-and-heap model helps explain bindings and objects, although the ECMAScript specification does not require engines to expose a particular physical memory layout.",
    "studentHub": "DOM element variables are references to live objects; two variables can point to the same StudentHub button.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 12: Primitive and Reference Behavior\n================================================================================\n\nDEFINITION\n----------\nPrimitive values are copied by value. Objects, arrays and functions are shared through references.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nA conceptual stack-and-heap model helps explain bindings and objects, although the ECMAScript specification does not require engines to expose a particular physical memory layout.\n\nSTUDENTHUB CONNECTION\n---------------------\nDOM element variables are references to live objects; two variables can point to the same StudentHub button.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nlet firstScore = 50;\nlet secondScore = firstScore;\nsecondScore = 90;\n\nconsole.log(\"Primitive values:\", firstScore, secondScore);\n\nconst firstStudent = { name: \"Aarav\", score: 50 };\nconst secondStudent = firstStudent;\nsecondStudent.score = 90;\n\nconsole.log(\"Shared object score:\", firstStudent.score);\nconsole.log(\"Same object:\", firstStudent === secondStudent);"
      }
    ]
  },
  {
    "id": "13_arithmetic_assignment_increment",
    "number": 13,
    "title": "Arithmetic and Assignment Operators",
    "category": "Operators & Flow",
    "definition": "Arithmetic operators calculate values. Assignment operators store or update values. Increment and decrement change numeric values by one.",
    "whyLearn": "These operators are required for totals, counts and indexes.",
    "technical": "The compound operator += reads, calculates and reassigns. Prefix and postfix increment differ when embedded in larger expressions.",
    "studentHub": "StudentHub uses arithmetic for slider indexes and unread counts.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 13: Arithmetic and Assignment Operators\n================================================================================\n\nDEFINITION\n----------\nArithmetic operators calculate values. Assignment operators store or update values. Increment and decrement change numeric values by one.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nThe compound operator += reads, calculates and reassigns. Prefix and postfix increment differ when embedded in larger expressions.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub uses arithmetic for slider indexes and unread counts.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nlet unreadCount = 2;\nunreadCount += 1;\nconsole.log(\"Unread count:\", unreadCount);\n\nconst a = 10;\nconst b = 3;\nconsole.log(a + b, a - b, a * b, a / b, a % b, a ** b);\n\nlet slideIndex = 0;\nconsole.log(\"Postfix returned:\", slideIndex++);\nconsole.log(\"Stored index:\", slideIndex);\nslideIndex++;\nconsole.log(\"After standalone increment:\", slideIndex);"
      }
    ]
  },
  {
    "id": "14_comparison_equality",
    "number": 14,
    "title": "Comparison and Equality",
    "category": "Operators & Flow",
    "definition": "Comparison operators produce booleans. Strict equality compares type and value without general coercion.",
    "whyLearn": "Accurate comparisons are essential for UI decisions and validation.",
    "technical": "Use === and !== in modern code. Objects compare by identity, not by matching property contents.",
    "studentHub": "StudentHub should compare roles, IDs, indexes and component state with strict equality.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 14: Comparison and Equality\n================================================================================\n\nDEFINITION\n----------\nComparison operators produce booleans. Strict equality compares type and value without general coercion.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nUse === and !== in modern code. Objects compare by identity, not by matching property contents.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub should compare roles, IDs, indexes and component state with strict equality.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconsole.log(10 > 5);\nconsole.log(10 >= 10);\nconsole.log(5 < 10);\nconsole.log(5 <= 5);\nconsole.log('5 == \"5\":', 5 == \"5\");\nconsole.log('5 === \"5\":', 5 === \"5\");\n\nconst role = \"student\";\nif (role === \"student\") {\n    console.log(\"Open student dashboard.\");\n}\n\nconst first = { id: 1 };\nconst second = { id: 1 };\nconst sameReference = first;\nconsole.log(first === second);\nconsole.log(first === sameReference);"
      }
    ]
  },
  {
    "id": "15_type_conversion_coercion",
    "number": 15,
    "title": "Explicit Conversion and Implicit Coercion",
    "category": "Operators & Flow",
    "definition": "Explicit conversion uses Number, String or Boolean. Implicit coercion occurs automatically during some operations.",
    "whyLearn": "Unexpected coercion is a frequent beginner bug, especially with form values.",
    "technical": "The plus operator can concatenate strings, while subtraction attempts numeric conversion. Explicit conversion makes intent visible.",
    "studentHub": "Convert StudentHub input values before numeric calculations.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 15: Explicit Conversion and Implicit Coercion\n================================================================================\n\nDEFINITION\n----------\nExplicit conversion uses Number, String or Boolean. Implicit coercion occurs automatically during some operations.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nThe plus operator can concatenate strings, while subtraction attempts numeric conversion. Explicit conversion makes intent visible.\n\nSTUDENTHUB CONNECTION\n---------------------\nConvert StudentHub input values before numeric calculations.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst inputValue = \"5\";\nconsole.log(\"String + number:\", inputValue + 2);\nconsole.log(\"Explicit number + number:\", Number(inputValue) + 2);\nconsole.log(\"String - number:\", inputValue - 2);\n\nconsole.log(String(25), typeof String(25));\nconsole.log(Number(\"25\"), typeof Number(\"25\"));\nconsole.log(Boolean(1), Boolean(0));\nconsole.log(\"Number of empty string:\", Number(\"\"));"
      }
    ]
  },
  {
    "id": "16_truthy_falsy",
    "number": 16,
    "title": "Truthy and Falsy Values",
    "category": "Operators & Flow",
    "definition": "Conditions convert values to Boolean form. Falsy values include false, 0, -0, 0n, empty string, null, undefined and NaN.",
    "whyLearn": "Truthiness supports validation, but students must preserve meaningful values such as zero.",
    "technical": "Empty arrays and objects are truthy. Use explicit length or property checks when emptiness matters.",
    "studentHub": "StudentHub can reject blank notification text after trimming.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 16: Truthy and Falsy Values\n================================================================================\n\nDEFINITION\n----------\nConditions convert values to Boolean form. Falsy values include false, 0, -0, 0n, empty string, null, undefined and NaN.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nEmpty arrays and objects are truthy. Use explicit length or property checks when emptiness matters.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can reject blank notification text after trimming.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst values = [false, 0, \"\", null, undefined, NaN, \"StudentHub\", [], {}];\n\nfor (const value of values) {\n    console.log(value, \"=>\", Boolean(value));\n}\n\nconst cleanNotice = \"   \".trim();\nif (!cleanNotice) {\n    console.log(\"Notice text is required.\");\n}\n\nconst notices = [];\nif (notices.length === 0) {\n    console.log(\"There are no notices.\");\n}"
      }
    ]
  },
  {
    "id": "17_logical_short_circuit_nullish",
    "number": 17,
    "title": "Logical Operators, Short-Circuiting and Nullish Coalescing",
    "category": "Operators & Flow",
    "definition": "Logical operators combine or reverse conditions. Nullish coalescing supplies a fallback only for null or undefined.",
    "whyLearn": "Students need to distinguish || from ?? when zero, false or an empty string are valid.",
    "technical": "Logical operators return operands, not always booleans, and stop evaluation when the result is known.",
    "studentHub": "Use ?? for default notification counts and && for combined permissions.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 17: Logical Operators, Short-Circuiting and Nullish Coalescing\n================================================================================\n\nDEFINITION\n----------\nLogical operators combine or reverse conditions. Nullish coalescing supplies a fallback only for null or undefined.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nLogical operators return operands, not always booleans, and stop evaluation when the result is known.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse ?? for default notification counts and && for combined permissions.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst isLoggedIn = true;\nconst hasPermission = true;\nif (isLoggedIn && hasPermission) console.log(\"Access granted.\");\n\nconst isFaculty = false;\nconst isAdmin = true;\nif (isFaculty || isAdmin) console.log(\"Staff dashboard available.\");\n\nconst isDisabled = false;\nconsole.log(\"Enabled:\", !isDisabled);\nconsole.log(\"Hello\" && \"StudentHub\");\nconsole.log(\"\" || \"Guest\");\n\nconst validZero = 0;\nconsole.log(\"Using ||:\", validZero || 10);\nconsole.log(\"Using ??:\", validZero ?? 10);"
      }
    ]
  },
  {
    "id": "18_if_else_guard_clauses",
    "number": 18,
    "title": "if, else and Guard Clauses",
    "category": "Operators & Flow",
    "definition": "if, else if and else choose which block executes. A guard clause handles invalid or exceptional input early.",
    "whyLearn": "Conditions are the foundation of validation and interactive behavior.",
    "technical": "Conditions run top-to-bottom. More specific ranges should appear before broader conditions.",
    "studentHub": "StudentHub can validate profile input, determine grades and decide when UI components should open.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 18: if, else and Guard Clauses\n================================================================================\n\nDEFINITION\n----------\nif, else if and else choose which block executes. A guard clause handles invalid or exceptional input early.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nConditions run top-to-bottom. More specific ranges should appear before broader conditions.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can validate profile input, determine grades and decide when UI components should open.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction determineGrade(marks) {\n    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {\n        return \"Invalid marks\";\n    }\n    if (marks >= 90) return \"A+\";\n    if (marks >= 80) return \"A\";\n    if (marks >= 70) return \"B\";\n    if (marks >= 50) return \"C\";\n    return \"Fail\";\n}\n\nconsole.log(determineGrade(92));\nconsole.log(determineGrade(74));\nconsole.log(determineGrade(35));\nconsole.log(determineGrade(120));"
      }
    ]
  },
  {
    "id": "19_switch_ternary",
    "number": 19,
    "title": "switch and Ternary Operator",
    "category": "Operators & Flow",
    "definition": "switch selects among several exact values. The ternary operator chooses between two expression results.",
    "whyLearn": "These structures provide concise alternatives when used appropriately.",
    "technical": "switch uses strict-style matching and missing break causes fall-through. Nested ternaries quickly reduce readability.",
    "studentHub": "StudentHub can select dashboard behavior by role or create a simple online/offline label.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 19: switch and Ternary Operator\n================================================================================\n\nDEFINITION\n----------\nswitch selects among several exact values. The ternary operator chooses between two expression results.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nswitch uses strict-style matching and missing break causes fall-through. Nested ternaries quickly reduce readability.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can select dashboard behavior by role or create a simple online/offline label.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst role = \"faculty\";\n\nswitch (role) {\n    case \"student\":\n        console.log(\"Open student dashboard.\");\n        break;\n    case \"faculty\":\n        console.log(\"Open faculty dashboard.\");\n        break;\n    case \"admin\":\n        console.log(\"Open admin dashboard.\");\n        break;\n    default:\n        console.log(\"Unknown role.\");\n}\n\nconst isOnline = true;\nconst statusLabel = isOnline ? \"Online\" : \"Offline\";\nconsole.log(statusLabel);"
      }
    ]
  },
  {
    "id": "20_loops_for_while_do_while",
    "number": 20,
    "title": "for, while and do...while Loops",
    "category": "Operators & Flow",
    "definition": "Loops repeat instructions. for is useful for counted repetition, while repeats while a condition remains true and do...while runs at least once.",
    "whyLearn": "Students need loops to process repeated records without copying code.",
    "technical": "Every loop requires a valid initialization, condition and update. Infinite loops can block the browser main thread.",
    "studentHub": "Use loops for notices, courses, FAQs, events and slider items.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 20: for, while and do...while Loops\n================================================================================\n\nDEFINITION\n----------\nLoops repeat instructions. for is useful for counted repetition, while repeats while a condition remains true and do...while runs at least once.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nEvery loop requires a valid initialization, condition and update. Infinite loops can block the browser main thread.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse loops for notices, courses, FAQs, events and slider items.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfor (let index = 0; index < 3; index++) {\n    console.log(\"for index:\", index);\n}\n\nlet unreadCount = 3;\nwhile (unreadCount > 0) {\n    console.log(\"Processing unread:\", unreadCount);\n    unreadCount--;\n}\n\nlet attempt = 1;\ndo {\n    console.log(\"Login attempt:\", attempt);\n    attempt++;\n} while (attempt <= 2);"
      }
    ]
  },
  {
    "id": "21_break_continue_for_of_for_in",
    "number": 21,
    "title": "break, continue, for...of and for...in",
    "category": "Operators & Flow",
    "definition": "break exits a loop, continue skips one iteration, for...of iterates values and for...in iterates enumerable property keys.",
    "whyLearn": "Students must match the loop to the data structure.",
    "technical": "for...of is suitable for arrays and iterables. for...in is normally for object keys and should not be the default for arrays.",
    "studentHub": "Use for...of for notice arrays and for...in only when examining StudentHub object properties.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 21: break, continue, for...of and for...in\n================================================================================\n\nDEFINITION\n----------\nbreak exits a loop, continue skips one iteration, for...of iterates values and for...in iterates enumerable property keys.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nfor...of is suitable for arrays and iterables. for...in is normally for object keys and should not be the default for arrays.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse for...of for notice arrays and for...in only when examining StudentHub object properties.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst notices = [\"General\", \"\", \"Exam\", \"Stop marker\", \"Hidden\"];\n\nfor (const notice of notices) {\n    if (notice === \"\") continue;\n    if (notice === \"Stop marker\") break;\n    console.log(\"Notice:\", notice);\n}\n\nconst student = { name: \"Aarav\", course: \"JavaScript\", active: true };\nfor (const key in student) {\n    console.log(key, \"=>\", student[key]);\n}"
      }
    ]
  },
  {
    "id": "22_function_declarations_parameters_return",
    "number": 22,
    "title": "Function Declarations, Parameters and Return Values",
    "category": "Functions & Scope",
    "definition": "A function declaration defines reusable behavior. Parameters receive input and return sends a result to the caller.",
    "whyLearn": "Functions reduce repetition, isolate responsibilities and improve testing.",
    "technical": "Each function call creates an execution context containing parameter bindings, local variables and access to outer scope.",
    "studentHub": "StudentHub functions can calculate marks, validate values and format data before rendering.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 22: Function Declarations, Parameters and Return Values\n================================================================================\n\nDEFINITION\n----------\nA function declaration defines reusable behavior. Parameters receive input and return sends a result to the caller.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nEach function call creates an execution context containing parameter bindings, local variables and access to outer scope.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub functions can calculate marks, validate values and format data before rendering.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction calculatePercentage(obtainedMarks, totalMarks) {\n    if (totalMarks <= 0) {\n        throw new Error(\"Total marks must be greater than zero.\");\n    }\n    return (obtainedMarks / totalMarks) * 100;\n}\n\nconst result = calculatePercentage(420, 500);\nconsole.log(\"Percentage:\", result.toFixed(2));\n\nfunction createWelcomeMessage(studentName, courseName) {\n    return `Welcome ${studentName}. Course: ${courseName}.`;\n}\n\nconsole.log(createWelcomeMessage(\"Aarav\", \"JavaScript\"));"
      }
    ]
  },
  {
    "id": "23_function_expressions_arrow_functions",
    "number": 23,
    "title": "Function Expressions and Arrow Functions",
    "category": "Functions & Scope",
    "definition": "A function expression stores a function in a variable. Arrow functions provide shorter syntax and lexical this behavior.",
    "whyLearn": "Students frequently encounter arrow functions in callbacks and array methods.",
    "technical": "Arrow functions do not create their own this or arguments and cannot be constructors. Parentheses are required to implicitly return an object literal.",
    "studentHub": "StudentHub event and array callbacks commonly use arrow functions, while object methods may use method syntax.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 23: Function Expressions and Arrow Functions\n================================================================================\n\nDEFINITION\n----------\nA function expression stores a function in a variable. Arrow functions provide shorter syntax and lexical this behavior.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nArrow functions do not create their own this or arguments and cannot be constructors. Parentheses are required to implicitly return an object literal.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub event and array callbacks commonly use arrow functions, while object methods may use method syntax.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst add = function (firstNumber, secondNumber) {\n    return firstNumber + secondNumber;\n};\n\nconst multiply = (firstNumber, secondNumber) => {\n    return firstNumber * secondNumber;\n};\n\nconst double = number => number * 2;\n\n// Parentheses make the braces an object expression.\nconst createNotice = title => ({\n    title,\n    isRead: false\n});\n\nconsole.log(add(10, 20));\nconsole.log(multiply(4, 5));\nconsole.log(double(8));\nconsole.log(createNotice(\"Exam form available\"));"
      }
    ]
  },
  {
    "id": "24_default_rest_spread_parameters",
    "number": 24,
    "title": "Default Parameters, Rest Parameters and Spread Arguments",
    "category": "Functions & Scope",
    "definition": "Default parameters supply fallback values, rest parameters collect remaining arguments and spread expands iterable values.",
    "whyLearn": "These features make functions flexible and reduce manual argument handling.",
    "technical": "A rest parameter must be final. Rest and spread share the ... syntax but collect and expand respectively.",
    "studentHub": "StudentHub can default notification types and calculate totals from flexible argument lists.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 24: Default Parameters, Rest Parameters and Spread Arguments\n================================================================================\n\nDEFINITION\n----------\nDefault parameters supply fallback values, rest parameters collect remaining arguments and spread expands iterable values.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nA rest parameter must be final. Rest and spread share the ... syntax but collect and expand respectively.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can default notification types and calculate totals from flexible argument lists.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction showNotification(message, type = \"information\") {\n    return `[${type.toUpperCase()}] ${message}`;\n}\n\nconsole.log(showNotification(\"Profile updated\"));\nconsole.log(showNotification(\"Invalid password\", \"error\"));\n\nfunction calculateTotal(...numbers) {\n    return numbers.reduce((total, number) => total + number, 0);\n}\n\nconsole.log(calculateTotal(10, 20, 30));\n\nconst marks = [80, 75, 90];\nconsole.log(\"Highest mark:\", Math.max(...marks));"
      }
    ]
  },
  {
    "id": "25_callbacks_higher_order_functions",
    "number": 25,
    "title": "Callbacks and Higher-Order Functions",
    "category": "Functions & Scope",
    "definition": "A callback is a function passed to another function. A higher-order function accepts or returns functions.",
    "whyLearn": "DOM events, timers and array methods depend on callbacks.",
    "technical": "Functions are first-class values: they can be stored, passed and returned.",
    "studentHub": "StudentHub passes event handlers to addEventListener and formatter functions to data-processing utilities.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 25: Callbacks and Higher-Order Functions\n================================================================================\n\nDEFINITION\n----------\nA callback is a function passed to another function. A higher-order function accepts or returns functions.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nFunctions are first-class values: they can be stored, passed and returned.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub passes event handlers to addEventListener and formatter functions to data-processing utilities.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction processNotice(title, formatter) {\n    return formatter(title);\n}\n\nfunction addPrefix(title) {\n    return `Notice: ${title}`;\n}\n\nconst result = processNotice(\"Exam form opens Monday\", addPrefix);\nconsole.log(result);\n\nconst uppercaseResult = processNotice(\n    \"Library update\",\n    title => title.toUpperCase()\n);\n\nconsole.log(uppercaseResult);\n\n// Pass addPrefix, not addPrefix(), when a callback reference is required."
      }
    ]
  },
  {
    "id": "26_scope_lexical_environment",
    "number": 26,
    "title": "Scope and Lexical Environment",
    "category": "Functions & Scope",
    "definition": "Scope determines where identifiers are accessible. JavaScript uses lexical scope based on where code is written.",
    "whyLearn": "Scope prevents accidental interference and helps organize state.",
    "technical": "Name resolution starts in the current lexical environment and follows outer environments until the global/module environment.",
    "studentHub": "StudentHub component variables should remain local to functions or modules rather than becoming unnecessary globals.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 26: Scope and Lexical Environment\n================================================================================\n\nDEFINITION\n----------\nScope determines where identifiers are accessible. JavaScript uses lexical scope based on where code is written.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nName resolution starts in the current lexical environment and follows outer environments until the global/module environment.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub component variables should remain local to functions or modules rather than becoming unnecessary globals.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst portalName = \"StudentHub\";\n\nfunction createProfileMessage() {\n    const sectionName = \"Profile\";\n\n    if (true) {\n        const action = \"Update\";\n        console.log(action, sectionName, portalName);\n    }\n\n    // action is unavailable here because const is block-scoped.\n}\n\ncreateProfileMessage();\n\nfunction outerFunction() {\n    const department = \"Information Technology\";\n\n    function innerFunction() {\n        const course = \"JavaScript\";\n        console.log(course, department, portalName);\n    }\n\n    innerFunction();\n}\n\nouterFunction();"
      }
    ]
  },
  {
    "id": "27_closures",
    "number": 27,
    "title": "Closures",
    "category": "Functions & Scope",
    "definition": "A closure is a function together with access to the lexical environment where it was created.",
    "whyLearn": "Closures preserve private state without global variables.",
    "technical": "Captured variables remain reachable through the returned or registered function after the outer call has completed.",
    "studentHub": "StudentHub can use closures for counters, slider indexes and component-specific state.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 27: Closures\n================================================================================\n\nDEFINITION\n----------\nA closure is a function together with access to the lexical environment where it was created.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nCaptured variables remain reachable through the returned or registered function after the outer call has completed.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can use closures for counters, slider indexes and component-specific state.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction createCounter(label) {\n    let count = 0;\n\n    return function incrementCounter() {\n        count++;\n        return `${label}: ${count}`;\n    };\n}\n\nconst unreadCounter = createCounter(\"Unread notifications\");\nconsole.log(unreadCounter());\nconsole.log(unreadCounter());\n\nconst clickCounter = createCounter(\"Button clicks\");\nconsole.log(clickCounter());\nconsole.log(unreadCounter());"
      }
    ]
  },
  {
    "id": "28_hoisting_temporal_dead_zone",
    "number": 28,
    "title": "Hoisting and Temporal Dead Zone",
    "category": "Functions & Scope",
    "definition": "Hoisting describes declaration processing before normal execution. Function declarations are available early, var is initialized to undefined and let/const cannot be accessed before initialization.",
    "whyLearn": "It prevents confusion around undefined and ReferenceError behavior.",
    "technical": "The inaccessible region before let or const initialization is the Temporal Dead Zone.",
    "studentHub": "Declare StudentHub variables before use to keep code predictable.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 28: Hoisting and Temporal Dead Zone\n================================================================================\n\nDEFINITION\n----------\nHoisting describes declaration processing before normal execution. Function declarations are available early, var is initialized to undefined and let/const cannot be accessed before initialization.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nThe inaccessible region before let or const initialization is the Temporal Dead Zone.\n\nSTUDENTHUB CONNECTION\n---------------------\nDeclare StudentHub variables before use to keep code predictable.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nshowPortalName();\n\nfunction showPortalName() {\n    console.log(\"StudentHub\");\n}\n\nconsole.log(\"oldCount before assignment:\", oldCount);\nvar oldCount = 5;\n\n// This would throw due to the Temporal Dead Zone:\n// console.log(currentCount);\n// let currentCount = 5;\n\nconst currentCount = 5;\nconsole.log(\"currentCount:\", currentCount);"
      }
    ]
  },
  {
    "id": "29_arrays_basics_mutation",
    "number": 29,
    "title": "Array Basics and Mutation Methods",
    "category": "Arrays & Objects",
    "definition": "An array stores an ordered collection. Indexes begin at zero and length reports element count.",
    "whyLearn": "StudentHub collections such as notices, FAQs and slides naturally use arrays.",
    "technical": "Arrays are specialized objects. push, pop, shift, unshift and splice mutate the original array.",
    "studentHub": "Use arrays for courses, notices, slides and events.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 29: Array Basics and Mutation Methods\n================================================================================\n\nDEFINITION\n----------\nAn array stores an ordered collection. Indexes begin at zero and length reports element count.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nArrays are specialized objects. push, pop, shift, unshift and splice mutate the original array.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse arrays for courses, notices, slides and events.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst courses = [\"HTML\", \"CSS\", \"JavaScript\"];\nconsole.log(\"First course:\", courses[0]);\nconsole.log(\"Length:\", courses.length);\n\ncourses.push(\"DOM\");\ncourses.unshift(\"Web Basics\");\nconst removedLast = courses.pop();\nconst removedFirst = courses.shift();\ncourses.splice(1, 0, \"Bootstrap\");\n\nconsole.log(\"Courses:\", courses);\nconsole.log(\"Removed first:\", removedFirst);\nconsole.log(\"Removed last:\", removedLast);"
      }
    ]
  },
  {
    "id": "30_array_methods_foreach_map_filter",
    "number": 30,
    "title": "forEach, map and filter",
    "category": "Arrays & Objects",
    "definition": "forEach performs an action for every element, map transforms every element into a new array and filter selects matching elements.",
    "whyLearn": "Students must know whether they need side effects, transformed data or selected data.",
    "technical": "forEach returns undefined. map and filter return new arrays, though callbacks can still mutate referenced objects if written carelessly.",
    "studentHub": "Use filter for active notices and map for display labels.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 30: forEach, map and filter\n================================================================================\n\nDEFINITION\n----------\nforEach performs an action for every element, map transforms every element into a new array and filter selects matching elements.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nforEach returns undefined. map and filter return new arrays, though callbacks can still mutate referenced objects if written carelessly.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse filter for active notices and map for display labels.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst events = [\n    { title: \"Hackathon\", active: true },\n    { title: \"Old Seminar\", active: false },\n    { title: \"Placement Talk\", active: true }\n];\n\nevents.forEach((event, index) => {\n    console.log(index, event.title);\n});\n\nconst activeEvents = events.filter(event => event.active);\nconst activeTitles = activeEvents.map(event => event.title);\n\nconsole.log(\"Active events:\", activeEvents);\nconsole.log(\"Active titles:\", activeTitles);"
      }
    ]
  },
  {
    "id": "31_array_methods_find_some_every_reduce",
    "number": 31,
    "title": "find, findIndex, some, every and reduce",
    "category": "Arrays & Objects",
    "definition": "find returns the first match, findIndex its index, some checks whether any match, every checks whether all match and reduce accumulates one result.",
    "whyLearn": "These methods express common collection questions clearly.",
    "technical": "find returns undefined when absent, findIndex returns -1 and reduce should normally receive an explicit initial accumulator.",
    "studentHub": "StudentHub can find a notice by ID, test unread state and total marks.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 31: find, findIndex, some, every and reduce\n================================================================================\n\nDEFINITION\n----------\nfind returns the first match, findIndex its index, some checks whether any match, every checks whether all match and reduce accumulates one result.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nfind returns undefined when absent, findIndex returns -1 and reduce should normally receive an explicit initial accumulator.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can find a notice by ID, test unread state and total marks.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst notices = [\n    { id: 1, title: \"Exam\", isRead: false },\n    { id: 2, title: \"Library\", isRead: true },\n    { id: 3, title: \"Placement\", isRead: false }\n];\n\nconsole.log(notices.find(notice => notice.id === 1));\nconsole.log(notices.findIndex(notice => notice.id === 3));\nconsole.log(notices.some(notice => !notice.isRead));\nconsole.log(notices.every(notice => notice.isRead));\n\nconst marks = [80, 75, 90];\nconst total = marks.reduce((sum, mark) => sum + mark, 0);\nconsole.log(\"Total:\", total);\nconsole.log(\"Average:\", total / marks.length);"
      }
    ]
  },
  {
    "id": "32_objects_properties_methods_this",
    "number": 32,
    "title": "Objects, Properties, Methods and this",
    "category": "Arrays & Objects",
    "definition": "An object groups related values under named properties. A method is a function stored as a property.",
    "whyLearn": "Objects represent application entities clearly.",
    "technical": "For normal methods, this depends on how the function is called. Arrow functions do not create their own this and are usually unsuitable for receiver-dependent methods.",
    "studentHub": "Represent a StudentHub student, notice, event or FAQ as an object.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 32: Objects, Properties, Methods and this\n================================================================================\n\nDEFINITION\n----------\nAn object groups related values under named properties. A method is a function stored as a property.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nFor normal methods, this depends on how the function is called. Arrow functions do not create their own this and are usually unsuitable for receiver-dependent methods.\n\nSTUDENTHUB CONNECTION\n---------------------\nRepresent a StudentHub student, notice, event or FAQ as an object.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst student = {\n    id: 101,\n    name: \"Aarav\",\n    course: \"JavaScript\",\n    isOnline: true,\n\n    describe() {\n        return `${this.name} is learning ${this.course}.`;\n    }\n};\n\nconsole.log(student.name);\n\nconst propertyName = \"course\";\nconsole.log(student[propertyName]);\n\nstudent.email = \"aarav@example.com\";\nstudent.isOnline = false;\n\nconsole.log(student.describe());\nconsole.log(student);"
      }
    ]
  },
  {
    "id": "33_nested_objects_object_utilities",
    "number": 33,
    "title": "Nested Objects and Object Utility Methods",
    "category": "Arrays & Objects",
    "definition": "Objects can contain nested objects and arrays. Object.keys, Object.values and Object.entries expose structure as arrays.",
    "whyLearn": "StudentHub records often contain nested profile, address, permissions and settings data.",
    "technical": "Nested access requires care when intermediate values may be absent. Object.entries supports key-value iteration.",
    "studentHub": "Use nested objects for profile settings and arrays for skills or enrolled courses.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 33: Nested Objects and Object Utility Methods\n================================================================================\n\nDEFINITION\n----------\nObjects can contain nested objects and arrays. Object.keys, Object.values and Object.entries expose structure as arrays.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nNested access requires care when intermediate values may be absent. Object.entries supports key-value iteration.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse nested objects for profile settings and arrays for skills or enrolled courses.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst student = {\n    name: \"Aarav\",\n    address: { city: \"Anand\", state: \"Gujarat\" },\n    skills: [\"HTML\", \"CSS\", \"JavaScript\"]\n};\n\nconsole.log(\"City:\", student.address.city);\nconsole.log(\"Second skill:\", student.skills[1]);\nconsole.log(\"Keys:\", Object.keys(student));\nconsole.log(\"Values:\", Object.values(student));\nconsole.log(\"Entries:\", Object.entries(student));\n\nfor (const [key, value] of Object.entries(student)) {\n    console.log(key, \"=>\", value);\n}"
      }
    ]
  },
  {
    "id": "34_destructuring_spread_cloning",
    "number": 34,
    "title": "Destructuring, Spread and Cloning",
    "category": "Arrays & Objects",
    "definition": "Destructuring extracts values from arrays or objects. Spread copies or combines iterable values and object properties.",
    "whyLearn": "These features reduce repetitive property access and support immutable-style updates.",
    "technical": "Spread creates shallow copies, so nested references remain shared. structuredClone can deep-clone supported data.",
    "studentHub": "StudentHub can copy a notice before updating its read state or destructure event details.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 34: Destructuring, Spread and Cloning\n================================================================================\n\nDEFINITION\n----------\nDestructuring extracts values from arrays or objects. Spread copies or combines iterable values and object properties.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nSpread creates shallow copies, so nested references remain shared. structuredClone can deep-clone supported data.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can copy a notice before updating its read state or destructure event details.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst student = {\n    name: \"Aarav\",\n    course: \"JavaScript\",\n    address: { city: \"Anand\" }\n};\n\nconst { name, course } = student;\nconsole.log(name, course);\n\nconst copiedStudent = {\n    ...student,\n    course: \"Advanced JavaScript\"\n};\n\ncopiedStudent.address.city = \"Ahmedabad\";\nconsole.log(\"Original city after shallow copy change:\", student.address.city);\n\nconst deepCopiedStudent = structuredClone(student);\ndeepCopiedStudent.address.city = \"Vadodara\";\nconsole.log(\"Original city:\", student.address.city);\nconsole.log(\"Deep-copy city:\", deepCopiedStudent.address.city);"
      }
    ]
  },
  {
    "id": "35_optional_chaining_nullish",
    "number": 35,
    "title": "Optional Chaining and Nullish Defaults",
    "category": "Arrays & Objects",
    "definition": "Optional chaining safely stops access when the previous value is null or undefined. Nullish coalescing supplies a fallback only for null or undefined.",
    "whyLearn": "These operators simplify optional data access while preserving valid falsy values such as zero.",
    "technical": "Optional chaining can hide required-data defects if used indiscriminately. Use explicit validation when absence is an error.",
    "studentHub": "StudentHub can read an optional social profile and preserve a valid zero unread count.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 35: Optional Chaining and Nullish Defaults\n================================================================================\n\nDEFINITION\n----------\nOptional chaining safely stops access when the previous value is null or undefined. Nullish coalescing supplies a fallback only for null or undefined.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nOptional chaining can hide required-data defects if used indiscriminately. Use explicit validation when absence is an error.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can read an optional social profile and preserve a valid zero unread count.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst student = {\n    name: \"Aarav\",\n    profile: { social: null }\n};\n\nconst linkedInUrl = student.profile?.social?.linkedIn;\nconsole.log(\"LinkedIn:\", linkedInUrl);\nconsole.log(\"Display URL:\", linkedInUrl ?? \"Not provided\");\n\nconst unreadCount = 0;\nconsole.log(\"Using ||:\", unreadCount || 10);\nconsole.log(\"Using ??:\", unreadCount ?? 10);"
      }
    ]
  },
  {
    "id": "36_errors_try_catch_throw_strict",
    "number": 36,
    "title": "Errors, try/catch, throw and Strict Mode",
    "category": "Errors & Async",
    "definition": "Errors represent invalid syntax, missing names, invalid operations or failed assumptions. try/catch handles thrown errors and throw creates one intentionally.",
    "whyLearn": "Students should learn to diagnose failures rather than ignore them.",
    "technical": "Strict mode prevents some silent mistakes. Common error classes include SyntaxError, ReferenceError, TypeError and RangeError.",
    "studentHub": "StudentHub should throw clear developer errors for missing required data and separately show user-friendly feedback.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 36: Errors, try/catch, throw and Strict Mode\n================================================================================\n\nDEFINITION\n----------\nErrors represent invalid syntax, missing names, invalid operations or failed assumptions. try/catch handles thrown errors and throw creates one intentionally.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nStrict mode prevents some silent mistakes. Common error classes include SyntaxError, ReferenceError, TypeError and RangeError.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub should throw clear developer errors for missing required data and separately show user-friendly feedback.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction calculatePercentage(obtainedMarks, totalMarks) {\n    if (!Number.isFinite(obtainedMarks)) {\n        throw new TypeError(\"Obtained marks must be a number.\");\n    }\n\n    if (!Number.isFinite(totalMarks) || totalMarks <= 0) {\n        throw new RangeError(\"Total marks must be greater than zero.\");\n    }\n\n    return (obtainedMarks / totalMarks) * 100;\n}\n\ntry {\n    console.log(calculatePercentage(80, 0));\n} catch (error) {\n    console.error(\"Calculation failed:\", error.name);\n    console.error(error.message);\n} finally {\n    console.log(\"Calculation attempt finished.\");\n}"
      }
    ]
  },
  {
    "id": "37_json",
    "number": 37,
    "title": "JSON Serialization and Parsing",
    "category": "Errors & Async",
    "definition": "JSON is a text format for structured data. JSON.stringify converts supported JavaScript data to text and JSON.parse converts text back to values.",
    "whyLearn": "Web applications commonly exchange profiles, notices and events as JSON.",
    "technical": "JSON excludes functions, undefined, symbols, comments and trailing commas. Property names use double quotes.",
    "studentHub": "StudentHub may receive student profiles and notices from an API as JSON.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 37: JSON Serialization and Parsing\n================================================================================\n\nDEFINITION\n----------\nJSON is a text format for structured data. JSON.stringify converts supported JavaScript data to text and JSON.parse converts text back to values.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nJSON excludes functions, undefined, symbols, comments and trailing commas. Property names use double quotes.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub may receive student profiles and notices from an API as JSON.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst student = {\n    id: 101,\n    name: \"Aarav\",\n    course: \"JavaScript\",\n    active: true\n};\n\nconst jsonText = JSON.stringify(student, null, 2);\nconsole.log(jsonText);\n\nconst parsedStudent = JSON.parse(jsonText);\nconsole.log(\"Parsed name:\", parsedStudent.name);\n\ntry {\n    JSON.parse(\"{ invalid JSON }\");\n} catch (error) {\n    console.error(\"Invalid JSON:\", error.message);\n}"
      }
    ]
  },
  {
    "id": "38_synchronous_timers_event_loop",
    "number": 38,
    "title": "Synchronous Execution, Timers and Event Loop",
    "category": "Errors & Async",
    "definition": "Synchronous code runs in call-stack order. Timers schedule callbacks through the runtime rather than pausing JavaScript.",
    "whyLearn": "Students need this before delayed notifications, automatic sliders and network operations.",
    "technical": "setTimeout adds a task after the delay threshold; it cannot run until the current stack is empty.",
    "studentHub": "StudentHub can hide a noncritical success banner after a delay.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 38: Synchronous Execution, Timers and Event Loop\n================================================================================\n\nDEFINITION\n----------\nSynchronous code runs in call-stack order. Timers schedule callbacks through the runtime rather than pausing JavaScript.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nsetTimeout adds a task after the delay threshold; it cannot run until the current stack is empty.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can hide a noncritical success banner after a delay.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconsole.log(\"1. Start\");\n\nsetTimeout(() => {\n    console.log(\"4. Timer callback\");\n}, 0);\n\nconsole.log(\"2. Middle\");\nconsole.log(\"3. End\");\n\n/* A zero delay means earliest eligible task, not immediate execution. */"
      }
    ]
  },
  {
    "id": "39_promises_microtasks",
    "number": 39,
    "title": "Promises and Microtasks",
    "category": "Errors & Async",
    "definition": "A Promise represents an eventual fulfilled or rejected asynchronous result.",
    "whyLearn": "Promises are the basis of modern API and asynchronous workflows.",
    "technical": "then, catch and finally return Promises. Promise handlers run as microtasks before the next timer task after synchronous code ends.",
    "studentHub": "StudentHub can use Promises when loading profile or notice data.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 39: Promises and Microtasks\n================================================================================\n\nDEFINITION\n----------\nA Promise represents an eventual fulfilled or rejected asynchronous result.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nthen, catch and finally return Promises. Promise handlers run as microtasks before the next timer task after synchronous code ends.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can use Promises when loading profile or notice data.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst profilePromise = new Promise((resolve, reject) => {\n    const profileAvailable = true;\n\n    if (profileAvailable) {\n        resolve({ name: \"Aarav\", course: \"JavaScript\" });\n    } else {\n        reject(new Error(\"Profile is unavailable.\"));\n    }\n});\n\nprofilePromise\n    .then(profile => {\n        console.log(\"Loaded profile:\", profile);\n        return profile.name;\n    })\n    .then(name => console.log(\"Student name:\", name))\n    .catch(error => console.error(error.message))\n    .finally(() => console.log(\"Profile request finished.\"));"
      }
    ]
  },
  {
    "id": "40_async_await",
    "number": 40,
    "title": "async and await",
    "category": "Errors & Async",
    "definition": "An async function always returns a Promise. await pauses the current async function until a Promise settles without blocking the entire runtime.",
    "whyLearn": "async/await makes asynchronous control flow easier to read and combine with try/catch.",
    "technical": "Independent asynchronous operations can be started together and awaited with Promise.all to avoid unnecessary sequential waiting.",
    "studentHub": "StudentHub can load student and notice data before displaying the dashboard.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 40: async and await\n================================================================================\n\nDEFINITION\n----------\nAn async function always returns a Promise. await pauses the current async function until a Promise settles without blocking the entire runtime.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nIndependent asynchronous operations can be started together and awaited with Promise.all to avoid unnecessary sequential waiting.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can load student and notice data before displaying the dashboard.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nfunction loadStudent() {\n    return new Promise(resolve => {\n        setTimeout(() => resolve({ id: 101, name: \"Aarav\" }), 200);\n    });\n}\n\nasync function displayStudent() {\n    try {\n        console.log(\"Loading student...\");\n        const student = await loadStudent();\n        console.log(\"Loaded:\", student);\n    } catch (error) {\n        console.error(\"Unable to load student:\", error.message);\n    }\n}\n\ndisplayStudent();"
      }
    ]
  },
  {
    "id": "41_modules_import_export",
    "number": 41,
    "title": "JavaScript Modules: import and export",
    "category": "Modules & Debug",
    "definition": "Modules divide code into files with explicit exports and imports.",
    "whyLearn": "Modules reduce globals, clarify dependencies and support maintainable architecture.",
    "technical": "Modules have file scope, use strict mode automatically and are deferred in browsers. Browser file imports may require a local server.",
    "studentHub": "StudentHub can export notification functions and import them into its main application module.",
    "howToRun": "Run `node app.mjs` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "app.mjs",
        "lang": "js",
        "code": "import {\n    formatNotification,\n    DEFAULT_TIMEOUT_MS\n} from \"./notifications.mjs\";\n\nconsole.log(formatNotification(\"Profile updated\", \"success\"));\nconsole.log(\"Default timeout:\", DEFAULT_TIMEOUT_MS);"
      },
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 41: JavaScript Modules: import and export\n================================================================================\n\nDEFINITION\n----------\nModules divide code into files with explicit exports and imports.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nModules have file scope, use strict mode automatically and are deferred in browsers. Browser file imports may require a local server.\n\nSTUDENTHUB CONNECTION\n---------------------\nStudentHub can export notification functions and import them into its main application module.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\n/* This explanatory file is not the module entry point.\nRun: node app.mjs\n\nnotifications.mjs exports reusable members.\napp.mjs imports and uses them.\n*/\nconsole.log(\"Run node app.mjs to execute the ES module example.\");"
      },
      {
        "name": "notifications.mjs",
        "lang": "js",
        "code": "export function formatNotification(message, type = \"info\") {\n    return `[${type.toUpperCase()}] ${message}`;\n}\n\nexport const DEFAULT_TIMEOUT_MS = 3000;"
      }
    ]
  },
  {
    "id": "42_prototypes_inheritance",
    "number": 42,
    "title": "Prototype Chain and Inheritance Basics",
    "category": "Modules & Debug",
    "definition": "JavaScript objects inherit properties and methods through a prototype chain.",
    "whyLearn": "This explains where array methods and many built-in methods originate.",
    "technical": "When a property is absent on an object, JavaScript searches prototypes until reaching null.",
    "studentHub": "DOM elements also inherit methods through chains such as HTMLButtonElement to EventTarget.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 42: Prototype Chain and Inheritance Basics\n================================================================================\n\nDEFINITION\n----------\nJavaScript objects inherit properties and methods through a prototype chain.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nWhen a property is absent on an object, JavaScript searches prototypes until reaching null.\n\nSTUDENTHUB CONNECTION\n---------------------\nDOM elements also inherit methods through chains such as HTMLButtonElement to EventTarget.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst courses = [\"HTML\", \"CSS\", \"JavaScript\"];\nconsole.log(\"Own map property:\", courses.hasOwnProperty(\"map\"));\nconsole.log(\"Inherited map function:\", typeof courses.map);\n\nconst studentPrototype = {\n    describe() {\n        return `${this.name} is a StudentHub user.`;\n    }\n};\n\nconst student = Object.create(studentPrototype);\nstudent.name = \"Aarav\";\n\nconsole.log(student.describe());\nconsole.log(\"Own name:\", student.hasOwnProperty(\"name\"));\nconsole.log(\"Own describe:\", student.hasOwnProperty(\"describe\"));"
      }
    ]
  },
  {
    "id": "43_console_debugging",
    "number": 43,
    "title": "Console and Debugging",
    "category": "Modules & Debug",
    "definition": "Debugging is the systematic process of locating, understanding and correcting defects.",
    "whyLearn": "Students should inspect actual state and execution instead of guessing.",
    "technical": "Developer tools provide breakpoints, scopes, watches, call stacks, DOM inspection and network inspection. debugger creates a programmatic breakpoint.",
    "studentHub": "Use console.table for StudentHub collections and breakpoints inside component functions.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 43: Console and Debugging\n================================================================================\n\nDEFINITION\n----------\nDebugging is the systematic process of locating, understanding and correcting defects.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nDeveloper tools provide breakpoints, scopes, watches, call stacks, DOM inspection and network inspection. debugger creates a programmatic breakpoint.\n\nSTUDENTHUB CONNECTION\n---------------------\nUse console.table for StudentHub collections and breakpoints inside component functions.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst students = [\n    { id: 1, name: \"Aarav\", active: true },\n    { id: 2, name: \"Diya\", active: false }\n];\n\nconsole.log(\"Normal information\");\nconsole.warn(\"Example warning\");\nconsole.error(\"Example error\");\nconsole.table(students);\n\nconsole.group(\"StudentHub Debug Group\");\nconsole.log(\"Student count:\", students.length);\nconsole.log(\"First student:\", students[0]);\nconsole.groupEnd();\n\nfunction calculateActiveCount(items) {\n    // Uncomment while using a debugger:\n    // debugger;\n    return items.filter(item => item.active).length;\n}\n\nconsole.log(\"Active students:\", calculateActiveCount(students));"
      }
    ]
  },
  {
    "id": "44_complete_pre_dom_studenthub_example",
    "number": 44,
    "title": "Complete Pre-DOM StudentHub Data Example",
    "category": "Modules & Debug",
    "definition": "This module combines variables, arrays, objects, functions, validation, callbacks and array methods without changing webpage elements.",
    "whyLearn": "Students should understand application logic independently before connecting it to DOM rendering.",
    "technical": "Separating data processing from UI manipulation improves testing and reduces browser coupling.",
    "studentHub": "After mastering this file, students can render activeReports into the StudentHub DOM.",
    "howToRun": "Run `node example.js` from this module folder.\n\nRead the comments in the code file before executing it. Predict the output first, then run the file and compare the actual output.",
    "files": [
      {
        "name": "example.js",
        "lang": "js",
        "code": "/*\n================================================================================\nMODULE 44: Complete Pre-DOM StudentHub Data Example\n================================================================================\n\nDEFINITION\n----------\nThis module combines variables, arrays, objects, functions, validation, callbacks and array methods without changing webpage elements.\n\nTECHNICAL UNDERSTANDING\n-----------------------\nSeparating data processing from UI manipulation improves testing and reduces browser coupling.\n\nSTUDENTHUB CONNECTION\n---------------------\nAfter mastering this file, students can render activeReports into the StudentHub DOM.\n\nLEARNING METHOD\n---------------\n1. Read every comment.\n2. Predict the output.\n3. Run the file.\n4. Change one value.\n5. Explain why the output changed.\n================================================================================\n*/\n\n\"use strict\";\n\nconst students = [\n    { id: 1, name: \"Aarav\", marks: [80, 75, 90], isActive: true },\n    { id: 2, name: \"Diya\", marks: [45, 55, 40], isActive: true },\n    { id: 3, name: \"Kabir\", marks: [92, 88, 95], isActive: false }\n];\n\nfunction calculateAverage(marks) {\n    if (!Array.isArray(marks)) {\n        throw new TypeError(\"Marks must be an array.\");\n    }\n    if (marks.length === 0) return 0;\n    const total = marks.reduce((sum, mark) => sum + mark, 0);\n    return total / marks.length;\n}\n\nfunction determineResult(average) {\n    return average >= 50 ? \"Pass\" : \"Fail\";\n}\n\nfunction createStudentReport(student) {\n    const average = calculateAverage(student.marks);\n    return { ...student, average, result: determineResult(average) };\n}\n\nconst reports = students.map(createStudentReport);\nconst activeReports = reports.filter(student => student.isActive);\n\nactiveReports.forEach(student => {\n    console.log(`${student.name}: ${student.average.toFixed(2)}% - ${student.result}`);\n});\n\nconsole.table(activeReports);"
      }
    ]
  }
];
