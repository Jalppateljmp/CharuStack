/* =====================================================================
   CharuStack — CPF (CEUC103) Data: C & C++ ONLY
   Strictly structured from:
   - Sem-1/CPF/Units/2026-2027-ODD-CEUC103-CPF-PracticalList.pdf (Sets 1–11)
   - Sem-1/CPF/File Handling/*.cpp (8 real C++ files verbatim)
   - Sem-1/CPF/Units/Chapter_*.pptx (7 theory chapter outlines + bonus deck)
   STRICT LANGUAGE RULE: Every code sample is strictly C (.c) or C++ (.cpp).
   ===================================================================== */
window.CPF_DATA = {
  meta: {
    code: "CEUC103",
    shortName: "CPF",
    alias: "DSA",
    fullName: "Computer Programming Foundation (DSA)",
    semester: "1st Sem",
    languages: "C & C++",
    totalSets: 11,
    totalFileExamples: 8,
    totalChapters: 7
  },

  practicals: [
    {
      id: "cpf-p1",
      setNo: 1,
      co: "CO1, CO2",
      title: "Compilation Process & Hello World (.i, .s, .o, exe)",
      aim: "Understand every compilation stage (preprocessing, compilation, assembly, linking, loading, execution) by writing a Hello World program and generating intermediate files.",
      tasks: [
        "Write a source file printing Hello World.",
        "Generate `.i` (preprocessor), `.s` (assembly), `.o` (object), and executable files.",
        "Compare Linux GCC commands with Code::Blocks / Turbo C."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    printf("Hello World\\n");
    printf("Course: CEUC103 - Computer Programming Foundation\\n");
    return 0;
}

/* GCC Intermediate File Commands:
   gcc -E hello.c -o hello.i   (Preprocessed source)
   gcc -S hello.i -o hello.s   (Assembly code)
   gcc -c hello.s -o hello.o   (Object file)
   gcc hello.o -o hello        (Executable)
   ./hello                     (Run) */`,
      cppCode: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World" << endl;
    cout << "Course: CEUC103 - Computer Programming Foundation" << endl;
    return 0;
}

/* G++ Intermediate File Commands:
   g++ -E hello.cpp -o hello.ii  (Preprocessed source)
   g++ -S hello.ii -o hello.s    (Assembly code)
   g++ -c hello.s -o hello.o     (Object file)
   g++ hello.o -o hello          (Executable)
   ./hello                       (Run) */`,
      sampleIO: `$ gcc hello.c -o hello && ./hello
Hello World
Course: CEUC103 - Computer Programming Foundation`,
      viva: [
        { q: "Why is the linker needed even for Hello World?", a: "Because `printf`/`cout` live in the standard C/C++ runtime libraries, not inside your source file. The linker resolves those external library symbols into the final executable." },
        { q: "What is inside `.i`, `.s`, and `.o` files?", a: "`.i` contains expanded macros and `#include` headers; `.s` contains human-readable assembly instructions; `.o` contains machine code with unresolved external references." }
      ]
    },
    {
      id: "cpf-p2",
      setNo: 2,
      co: "CO1",
      title: "Problem Analysis & SRMS Prototype (I/O & Formatting)",
      aim: "Build the initial Student Record Management System (SRMS) prototype by identifying IPO, designing test cases, and formatting student registration details.",
      tasks: [
        "Display software title, version, academic year, and institute name.",
        "Accept Enrollment Number, Student Name, Branch, Semester, and Mobile Number.",
        "Display the complete student record in a clean formatted report."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    char enroll[20], name[50], branch[20], mobile[15];
    int sem;

    printf("*************************************************\\n");
    printf("*   STUDENT RECORD MANAGEMENT SYSTEM (v1.0)     *\\n");
    printf("*   CHARUSAT University | Academic Year 2026-27 *\\n");
    printf("*************************************************\\n");

    printf("Enter Enrollment Number : ");
    scanf("%19s", enroll);
    printf("Enter Student Name      : ");
    scanf(" %49[^\\n]", name);
    printf("Enter Branch            : ");
    scanf("%19s", branch);
    printf("Enter Semester          : ");
    scanf("%d", &sem);
    printf("Enter Mobile Number     : ");
    scanf("%14s", mobile);

    printf("\\n------------------------------------------\\n");
    printf("Student Information\\n");
    printf("------------------------------------------\\n");
    printf("Enrollment Number : %s\\n", enroll);
    printf("Student Name      : %s\\n", name);
    printf("Branch            : %s\\n", branch);
    printf("Semester          : %d\\n", sem);
    printf("Mobile Number     : %s\\n", mobile);
    printf("------------------------------------------\\n");
    return 0;
}`,
      cppCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string enroll, name, branch, mobile;
    int sem;

    cout << "*************************************************\\n";
    cout << "*   STUDENT RECORD MANAGEMENT SYSTEM (v1.0)     *\\n";
    cout << "*   CHARUSAT University | Academic Year 2026-27 *\\n";
    cout << "*************************************************\\n";

    cout << "Enter Enrollment Number : ";
    cin >> enroll;
    cin.ignore();
    cout << "Enter Student Name      : ";
    getline(cin, name);
    cout << "Enter Branch            : ";
    cin >> branch;
    cout << "Enter Semester          : ";
    cin >> sem;
    cout << "Enter Mobile Number     : ";
    cin >> mobile;

    cout << "\\n------------------------------------------\\n";
    cout << "Student Information\\n";
    cout << "------------------------------------------\\n";
    cout << "Enrollment Number : " << enroll << "\\n";
    cout << "Student Name      : " << name << "\\n";
    cout << "Branch            : " << branch << "\\n";
    cout << "Semester          : " << sem << "\\n";
    cout << "Mobile Number     : " << mobile << "\\n";
    cout << "------------------------------------------\\n";
    return 0;
}`,
      sampleIO: `Enter Enrollment Number : 26CSE001
Enter Student Name      : Akshar Patel
Enter Branch            : CSE
Enter Semester          : 1
Enter Mobile Number     : 9999999999
------------------------------------------
Student Information
------------------------------------------
Enrollment Number : 26CSE001
Student Name      : Akshar Patel
Branch            : CSE
Semester          : 1
Mobile Number     : 9999999999`,
      viva: [
        { q: "Why use ` %49[^\\n]` in C `scanf` or `getline()` in C++?", a: "Standard `%s` and `cin >>` stop at whitespace, so multi-word names like `Akshar Patel` get truncated unless you read up to the newline." },
        { q: "Why test with valid, invalid, and boundary cases?", a: "Boundary inputs (e.g. Semester = 0 or 9) expose off-by-one and validation bugs early before deployment." }
      ]
    },
    {
      id: "cpf-p3",
      setNo: 3,
      co: "CO2",
      title: "Operators, Academic Summary & Increment/Decrement Tracing",
      aim: "Extend SRMS to compute Total, Average, and Percentage for Mathematics, Physics, and CPF, and observe pre/post increment & decrement operators.",
      tasks: [
        "Calculate Total, Average, and Percentage for 3 subjects.",
        "Trace `++cpfMarks`, `--cpfMarks`, `cpfMarks++`, and `cpfMarks--`.",
        "Distinguish lexical, syntax, semantic, runtime, and logical errors."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    float math, physics, cpf, total, avg, pct;
    printf("Enter marks (Math Physics CPF): ");
    scanf("%f %f %f", &math, &physics, &cpf);

    total = math + physics + cpf;
    avg = total / 3.0f;
    pct = (total / 300.0f) * 100.0f;

    printf("Total: %.2f | Average: %.2f | Percentage: %.2f%%\\n", total, avg, pct);

    int cpfMarks = 70;
    printf("\\nOperator Observation (starting at 70):\\n");
    printf("++cpfMarks returns %d (after: %d)\\n", ++cpfMarks, cpfMarks);
    printf("--cpfMarks returns %d (after: %d)\\n", --cpfMarks, cpfMarks);
    printf("cpfMarks++ returns %d ", cpfMarks++);
    printf("(after: %d)\\n", cpfMarks);
    printf("cpfMarks-- returns %d ", cpfMarks--);
    printf("(after: %d)\\n", cpfMarks);
    return 0;
}`,
      cppCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    float math, physics, cpf;
    cout << "Enter marks (Math Physics CPF): ";
    cin >> math >> physics >> cpf;

    float total = math + physics + cpf;
    float avg = total / 3.0f;
    float pct = (total / 300.0f) * 100.0f;

    cout << fixed << setprecision(2);
    cout << "Total: " << total << " | Average: " << avg
         << " | Percentage: " << pct << "%\\n";

    int cpfMarks = 70;
    cout << "\\nOperator Observation (starting at 70):\\n";
    cout << "++cpfMarks returns " << ++cpfMarks << " (after: " << cpfMarks << ")\\n";
    cout << "--cpfMarks returns " << --cpfMarks << " (after: " << cpfMarks << ")\\n";
    int postInc = cpfMarks++;
    cout << "cpfMarks++ returns " << postInc << " (after: " << cpfMarks << ")\\n";
    int postDec = cpfMarks--;
    cout << "cpfMarks-- returns " << postDec << " (after: " << cpfMarks << ")\\n";
    return 0;
}`,
      sampleIO: `Enter marks (Math Physics CPF): 80 75 70
Total: 225.00 | Average: 75.00 | Percentage: 75.00%

Operator Observation (starting at 70):
++cpfMarks returns 71 (after: 71)
--cpfMarks returns 70 (after: 70)
cpfMarks++ returns 70 (after: 71)
cpfMarks-- returns 71 (after: 70)`,
      viva: [
        { q: "What is the key caveat in `++x + x++` inside one statement?", a: "Modifying the same variable more than once between sequence points causes **undefined behavior** in C/C++ — always evaluate each update separately in production code." }
      ]
    },
    {
      id: "cpf-p4",
      setNo: 4,
      co: "CO3",
      title: "Decision Making & Menu-Driven SRMS (if-else, switch)",
      aim: "Automate Pass/Fail result, Grade assignment (`O`, `A+`, `A`, `B+`, `B`, `C`, `F`) using an `else-if` ladder, and build a menu-driven interface with `switch-case`.",
      tasks: [
        "Determine PASS/FAIL using `if-else` (threshold 40%).",
        "Assign Grade & Remark using the official CHARUSAT grading ladder.",
        "Build a 5-option `switch-case` menu (Register, Display, Enter Marks, Result, Exit)."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    int choice, registered = 0, hasMarks = 0;
    char enroll[20] = "", name[50] = "";
    float m1 = 0, m2 = 0, m3 = 0, total = 0, pct = 0;

menu:
    printf("\\n1. Register  2. Display  3. Marks  4. Result  5. Exit\\nChoice: ");
    scanf("%d", &choice);

    switch (choice) {
        case 1:
            printf("Enrollment & Name: ");
            scanf("%19s %49[^\\n]", enroll, name);
            registered = 1;
            printf("Student Registered Successfully.\\n");
            goto menu;
        case 2:
            if (!registered) printf("No student registered yet.\\n");
            else printf("Enrollment: %s | Name: %s\\n", enroll, name);
            goto menu;
        case 3:
            printf("Enter Math, Physics, CPF marks: ");
            scanf("%f %f %f", &m1, &m2, &m3);
            total = m1 + m2 + m3;
            pct = total / 3.0f;
            hasMarks = 1;
            printf("Marks Entered Successfully.\\n");
            goto menu;
        case 4:
            if (!hasMarks) { printf("Enter marks first.\\n"); goto menu; }
            printf("Total: %.2f | Pct: %.2f%% | ", total, pct);
            if (pct >= 90) printf("Grade: O (Outstanding)\\n");
            else if (pct >= 80) printf("Grade: A+ (Excellent)\\n");
            else if (pct >= 70) printf("Grade: A (Very Good)\\n");
            else if (pct >= 60) printf("Grade: B+ (Good)\\n");
            else if (pct >= 50) printf("Grade: B (Satisfactory)\\n");
            else if (pct >= 40) printf("Grade: C (Needs Improvement)\\n");
            else printf("Grade: F (Failed)\\n");
            goto menu;
        case 5:
            printf("Exiting SRMS.\\n");
            break;
        default:
            printf("Invalid choice.\\n");
            goto menu;
    }
    return 0;
}`,
      cppCode: `#include <iostream>
#include <string>
#include <iomanip>
using namespace std;

int main() {
    int choice;
    bool registered = false, hasMarks = false;
    string enroll, name;
    float m1 = 0, m2 = 0, m3 = 0, total = 0, pct = 0;

    do {
        cout << "\\n1. Register  2. Display  3. Marks  4. Result  5. Exit\\nChoice: ";
        cin >> choice;

        switch (choice) {
            case 1:
                cout << "Enrollment: ";
                cin >> enroll;
                cin.ignore();
                cout << "Name: ";
                getline(cin, name);
                registered = true;
                cout << "Student Registered Successfully.\\n";
                break;
            case 2:
                if (!registered) cout << "No student registered yet.\\n";
                else cout << "Enrollment: " << enroll << " | Name: " << name << "\\n";
                break;
            case 3:
                cout << "Enter Math, Physics, CPF marks: ";
                cin >> m1 >> m2 >> m3;
                total = m1 + m2 + m3;
                pct = total / 3.0f;
                hasMarks = true;
                cout << "Marks Entered Successfully.\\n";
                break;
            case 4:
                if (!hasMarks) { cout << "Enter marks first.\\n"; break; }
                cout << fixed << setprecision(2) << "Total: " << total << " | Pct: " << pct << "% | ";
                if (pct >= 90) cout << "Grade: O (Outstanding)\\n";
                else if (pct >= 80) cout << "Grade: A+ (Excellent)\\n";
                else if (pct >= 70) cout << "Grade: A (Very Good)\\n";
                else if (pct >= 60) cout << "Grade: B+ (Good)\\n";
                else if (pct >= 50) cout << "Grade: B (Satisfactory)\\n";
                else if (pct >= 40) cout << "Grade: C (Needs Improvement)\\n";
                else cout << "Grade: F (Failed)\\n";
                break;
            case 5:
                cout << "Exiting SRMS.\\n";
                break;
            default:
                cout << "Invalid choice.\\n";
        }
    } while (choice != 5);
    return 0;
}`,
      sampleIO: `Choice: 3
Enter Math, Physics, CPF marks: 88 84 90
Marks Entered Successfully.
Choice: 4
Total: 262.00 | Pct: 87.33% | Grade: A+ (Excellent)`,
      viva: [
        { q: "When is `switch-case` preferred over an `else-if` ladder?", a: "When branching on exact discrete integer or character values (like menu choices 1–5); use `else-if` for continuous ranges like percentage bands." }
      ]
    },
    {
      id: "cpf-p5",
      setNo: 5,
      co: "CO3",
      title: "Iterative Constructs & Nested Loop Patterns (for, while, do-while)",
      aim: "Accept dynamic subject counts with `for`, support batch registration with `while`, keep menus running with `do-while`, and print LED numeric/alphabet pyramids.",
      tasks: [
        "Use `for` for N subjects marks entry.",
        "Print numeric triangle, alphabet triangle, and full palindrome number/alphabet pyramids."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    int n = 5;
    printf("1) Numeric Triangle:\\n");
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }

    printf("\\n2) Full Number Pyramid:\\n");
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf("  ");
        for (int j = 1; j <= i; j++) printf("%d ", j);
        for (int j = i - 1; j >= 1; j--) printf("%d ", j);
        printf("\\n");
    }

    printf("\\n3) Full Alphabet Pyramid:\\n");
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf("  ");
        for (int j = 0; j < i; j++) printf("%c ", 'A' + j);
        for (int j = i - 2; j >= 0; j--) printf("%c ", 'A' + j);
        printf("\\n");
    }
    return 0;
}`,
      cppCode: `#include <iostream>
using namespace std;

int main() {
    int n = 5;
    cout << "1) Numeric Triangle:\\n";
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) cout << j << " ";
        cout << "\\n";
    }

    cout << "\\n2) Full Number Pyramid:\\n";
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) cout << "  ";
        for (int j = 1; j <= i; j++) cout << j << " ";
        for (int j = i - 1; j >= 1; j--) cout << j << " ";
        cout << "\\n";
    }

    cout << "\\n3) Full Alphabet Pyramid:\\n";
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) cout << "  ";
        for (int j = 0; j < i; j++) cout << char('A' + j) << " ";
        for (int j = i - 2; j >= 0; j--) cout << char('A' + j) << " ";
        cout << "\\n";
    }
    return 0;
}`,
      sampleIO: `Full Number Pyramid:
        1
      1 2 1
    1 2 3 2 1
  1 2 3 4 3 2 1
1 2 3 4 5 4 3 2 1`,
      viva: [
        { q: "Why use `do-while` for a menu instead of `while`?", a: "`do-while` is exit-controlled, guaranteeing the menu prints and accepts input at least once before evaluating the exit condition." }
      ]
    },
    {
      id: "cpf-p6",
      setNo: 6,
      co: "CO3",
      title: "1D & 2D Arrays: Ranking, Matrix Multiplication & Merge",
      aim: "Store multiple records in 1D arrays (search, sort, top 3, insert/update/delete) and perform 3×3 matrix multiplication plus sorted array merging.",
      tasks: [
        "Multiply two 3×3 matrices using nested loops.",
        "Merge two sorted 1D arrays into a single sorted array."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    int A[3][3] = {{2,5,8},{3,6,9},{4,7,10}};
    int B[3][3] = {{2,3,4},{9,7,6},{1,5,2}};
    int C[3][3] = {0};

    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            for (int k = 0; k < 3; k++)
                C[i][j] += A[i][k] * B[k][j];

    printf("Resultant 3x3 Matrix:\\n");
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) printf("%4d", C[i][j]);
        printf("\\n");
    }

    int X[5] = {10,20,30,40,60}, Y[5] = {15,25,35,45,55}, M[10];
    int i = 0, j = 0, k = 0;
    while (i < 5 && j < 5) M[k++] = (X[i] <= Y[j]) ? X[i++] : Y[j++];
    while (i < 5) M[k++] = X[i++];
    while (j < 5) M[k++] = Y[j++];

    printf("\\nMerged Sorted Array:\\n");
    for (int p = 0; p < 10; p++) printf("%d ", M[p]);
    printf("\\n");
    return 0;
}`,
      cppCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int A[3][3] = {{2,5,8},{3,6,9},{4,7,10}};
    int B[3][3] = {{2,3,4},{9,7,6},{1,5,2}};
    int C[3][3] = {};

    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3; j++)
            for (int k = 0; k < 3; k++)
                C[i][j] += A[i][k] * B[k][j];

    cout << "Resultant 3x3 Matrix:\\n";
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) cout << setw(4) << C[i][j];
        cout << "\\n";
    }

    int X[5] = {10,20,30,40,60}, Y[5] = {15,25,35,45,55}, M[10];
    int i = 0, j = 0, k = 0;
    while (i < 5 && j < 5) M[k++] = (X[i] <= Y[j]) ? X[i++] : Y[j++];
    while (i < 5) M[k++] = X[i++];
    while (j < 5) M[k++] = Y[j++];

    cout << "\\nMerged Sorted Array:\\n";
    for (int p = 0; p < 10; p++) cout << M[p] << " ";
    cout << "\\n";
    return 0;
}`,
      sampleIO: `Resultant 3x3 Matrix:
  57  81  54
  69  96  66
  81 111  78

Merged Sorted Array:
10 15 20 25 30 35 40 45 55 60`,
      viva: [
        { q: "Why is element shifting required during array insert/delete?", a: "Arrays occupy contiguous memory; inserting or deleting in the middle requires shifting trailing elements to keep indices sequential without gaps." }
      ]
    },
    {
      id: "cpf-p7",
      setNo: 7,
      co: "CO3",
      title: "String Processing & Palindrome / Pattern Analyzer",
      aim: "Analyze text using character arrays and standard string functions: character/word counts, concatenation, substring search, case conversion, reverse, and palindrome check.",
      tasks: [
        "Count characters, words, alphabets, digits, and special characters.",
        "Search keyword position using `strstr()` / `.find()` and check palindrome."
      ],
      cCode: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    char text[200] = "Programming makes problem solving easier.";
    char key[] = "solving", word[] = "level";
    int alpha = 0, digits = 0, special = 0, words = 1;

    for (int i = 0; text[i] != '\\0'; i++) {
        if (isalpha((unsigned char)text[i])) alpha++;
        else if (isdigit((unsigned char)text[i])) digits++;
        else if (text[i] == ' ') words++;
        else special++;
    }

    char *pos = strstr(text, key);
    int len = (int)strlen(word), isPal = 1;
    for (int i = 0; i < len / 2; i++)
        if (word[i] != word[len - 1 - i]) isPal = 0;

    printf("Chars: %zu | Words: %d | Alpha: %d | Digits: %d | Special: %d\\n",
           strlen(text), words, alpha, digits, special);
    if (pos) printf("Keyword '%s' found at index %ld\\n", key, (long)(pos - text));
    printf("'%s' -> %s\\n", word, isPal ? "Palindrome" : "Not Palindrome");
    return 0;
}`,
      cppCode: `#include <iostream>
#include <string>
#include <cctype>
#include <algorithm>
using namespace std;

int main() {
    string text = "Programming makes problem solving easier.";
    string key = "solving", word = "level";
    int alpha = 0, digits = 0, special = 0, words = 1;

    for (char ch : text) {
        if (isalpha(static_cast<unsigned char>(ch))) alpha++;
        else if (isdigit(static_cast<unsigned char>(ch))) digits++;
        else if (ch == ' ') words++;
        else special++;
    }

    size_t pos = text.find(key);
    string rev = word;
    reverse(rev.begin(), rev.end());

    cout << "Chars: " << text.size() << " | Words: " << words
         << " | Alpha: " << alpha << " | Digits: " << digits
         << " | Special: " << special << "\\n";
    if (pos != string::npos)
        cout << "Keyword '" << key << "' found at index " << pos << "\\n";
    cout << "'" << word << "' -> " << (word == rev ? "Palindrome" : "Not Palindrome") << "\\n";
    return 0;
}`,
      sampleIO: `Chars: 41 | Words: 5 | Alpha: 36 | Digits: 0 | Special: 1
Keyword 'solving' found at index 26
'level' -> Palindrome`,
      viva: [
        { q: "Differentiate `strcmp()` and `strstr()`.", a: "`strcmp(a, b)` compares two full strings lexicographically (returns 0 if equal). `strstr(hay, needle)` searches for the first occurrence of a substring." }
      ]
    },
    {
      id: "cpf-p8",
      setNo: 8,
      co: "CO4",
      title: "Modular Functions, Call by Value/Ref & Recursion",
      aim: "Modularize programs using user-defined functions, compare Call by Value vs Call by Reference, and implement recursive Factorial, Fibonacci, Reverse Number, and Decimal-to-Binary.",
      tasks: [
        "Compare Call by Value vs Call by Reference (`*` pointer in C, `&` reference in C++).",
        "Compute Factorial, Sum of Digits, and Decimal → Binary recursively."
      ],
      cCode: `#include <stdio.h>

void swapByValue(int a, int b) { int t = a; a = b; b = t; }
void swapByRef(int *a, int *b) { int t = *a; *a = *b; *b = t; }

long long factorial(int n) {
    return (n <= 1) ? 1 : (long long)n * factorial(n - 1);
}

int sumDigits(int n) {
    return (n == 0) ? 0 : (n % 10) + sumDigits(n / 10);
}

void decToBin(int n) {
    if (n > 1) decToBin(n / 2);
    printf("%d", n % 2);
}

int main(void) {
    int x = 10, y = 20;
    swapByValue(x, y);
    printf("After Call by Value : x=%d y=%d\\n", x, y);
    swapByRef(&x, &y);
    printf("After Call by Ref   : x=%d y=%d\\n", x, y);

    printf("Factorial(5)   = %lld\\n", factorial(5));
    printf("SumDigits(543) = %d\\n", sumDigits(543));
    printf("Binary(13)     = ");
    decToBin(13);
    printf("\\n");
    return 0;
}`,
      cppCode: `#include <iostream>
using namespace std;

void swapByValue(int a, int b) { int t = a; a = b; b = t; }
void swapByRef(int &a, int &b) { int t = a; a = b; b = t; }

long long factorial(int n) {
    return (n <= 1) ? 1 : static_cast<long long>(n) * factorial(n - 1);
}

int sumDigits(int n) {
    return (n == 0) ? 0 : (n % 10) + sumDigits(n / 10);
}

void decToBin(int n) {
    if (n > 1) decToBin(n / 2);
    cout << (n % 2);
}

int main() {
    int x = 10, y = 20;
    swapByValue(x, y);
    cout << "After Call by Value : x=" << x << " y=" << y << "\\n";
    swapByRef(x, y);
    cout << "After Call by Ref   : x=" << x << " y=" << y << "\\n";

    cout << "Factorial(5)   = " << factorial(5) << "\\n";
    cout << "SumDigits(543) = " << sumDigits(543) << "\\n";
    cout << "Binary(13)     = ";
    decToBin(13);
    cout << "\\n";
    return 0;
}`,
      sampleIO: `After Call by Value : x=10 y=20
After Call by Ref   : x=20 y=10
Factorial(5)   = 120
SumDigits(543) = 12
Binary(13)     = 1101`,
      viva: [
        { q: "Why is a base condition mandatory in recursion?", a: "Without a terminating base case, recursive calls keep pushing frames onto the call stack until a Stack Overflow occurs." }
      ]
    },
    {
      id: "cpf-p9",
      setNo: 9,
      co: "CO5",
      title: "Pointers, Multi-Level Referencing & Dynamic Memory",
      aim: "Explore variable addresses, single/double/triple pointers, offset arithmetic, dynamic heap allocation (`malloc`/`free` in C, `new[]`/`delete[]` in C++), and safe pointer resets (`NULL`/`nullptr`).",
      tasks: [
        "Display variable values, addresses, and triple-pointer dereference.",
        "Dynamically allocate an array of percentages, compute average/max/min, free memory, and reset pointer."
      ],
      cCode: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int val = 50;
    int *p1 = &val, **p2 = &p1, ***p3 = &p2;
    printf("Triple pointer value: %d (addr: %p)\\n", ***p3, (void *)p1);

    int n = 3;
    float *pct = (float *)malloc((size_t)n * sizeof(float));
    if (!pct) return 1;

    *(pct + 0) = 86.40f;
    *(pct + 1) = 82.60f;
    *(pct + 2) = 91.20f;

    float sum = 0, mx = pct[0], mn = pct[0];
    for (int i = 0; i < n; i++) {
        printf("Record %d -> %.2f%% at %p\\n", i + 1, *(pct + i), (void *)(pct + i));
        sum += *(pct + i);
        if (*(pct + i) > mx) mx = *(pct + i);
        if (*(pct + i) < mn) mn = *(pct + i);
    }
    printf("Avg: %.2f%% | Max: %.2f%% | Min: %.2f%%\\n", sum / n, mx, mn);

    free(pct);
    pct = NULL;
    printf("Heap memory released and pointer reset to NULL.\\n");
    return 0;
}`,
      cppCode: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int val = 50;
    int *p1 = &val, **p2 = &p1, ***p3 = &p2;
    cout << "Triple pointer value: " << ***p3 << " (addr: " << p1 << ")\\n";

    int n = 3;
    float *pct = new float[n]{86.40f, 82.60f, 91.20f};

    float sum = 0, mx = pct[0], mn = pct[0];
    cout << fixed << setprecision(2);
    for (int i = 0; i < n; i++) {
        cout << "Record " << i + 1 << " -> " << *(pct + i)
             << "% at " << (pct + i) << "\\n";
        sum += *(pct + i);
        if (*(pct + i) > mx) mx = *(pct + i);
        if (*(pct + i) < mn) mn = *(pct + i);
    }
    cout << "Avg: " << sum / n << "% | Max: " << mx << "% | Min: " << mn << "%\\n";

    delete[] pct;
    pct = nullptr;
    cout << "Heap memory released and pointer reset to nullptr.\\n";
    return 0;
}`,
      sampleIO: `Triple pointer value: 50 (addr: 0x7ffc...)
Record 1 -> 86.40% at 0x55a8...
Record 2 -> 82.60% at 0x55a8...
Record 3 -> 91.20% at 0x55a8...
Avg: 86.73% | Max: 91.20% | Min: 82.60%
Heap memory released and pointer reset to nullptr.`,
      viva: [
        { q: "Why set a pointer to `NULL`/`nullptr` after `free`/`delete[]`?", a: "To avoid a dangling pointer; resetting ensures later null-checks can safely detect that the memory is no longer valid." }
      ]
    },
    {
      id: "cpf-p10",
      setNo: 10,
      co: "CO6",
      title: "Data Modeling: Nested Struct, Union & Padding Analysis",
      aim: "Model SRMS using nested structures and pointer-to-structure functions, then compare `struct` padding/alignment and shared-memory `union` sizes using `sizeof()`.",
      tasks: [
        "Create nested `struct Academic` and `struct Contact` inside `struct Student`.",
        "Compare `sizeof()` of two differently ordered structs (padding) vs a `union`."
      ],
      cCode: `#include <stdio.h>

struct Academic { int sem; float pct; char grade[3]; };
struct Contact  { char mobile[15]; char email[40]; };
struct Student  { char enroll[15]; char name[30]; struct Academic ac; struct Contact ct; };

struct PaddedA  { char a; int b; char c; };  /* 12 bytes typically */
struct PackedB  { int b; char a; char c; };  /*  8 bytes typically */
union SharedVal { int i; float f; char c; }; /*  4 bytes typically */

void showStudent(const struct Student *s) {
    printf("%s | %s | Sem %d | %.2f%% (%s) | %s\\n",
           s->enroll, s->name, s->ac.sem, s->ac.pct, s->ac.grade, s->ct.email);
}

int main(void) {
    struct Student st = {"24CE001", "Amit Patel", {1, 86.40f, "A+"}, {"9876543210", "amit@gmail.com"}};
    showStudent(&st);

    printf("\\nsizeof(PaddedA) = %zu bytes\\n", sizeof(struct PaddedA));
    printf("sizeof(PackedB) = %zu bytes\\n", sizeof(struct PackedB));
    printf("sizeof(SharedVal union) = %zu bytes\\n", sizeof(union SharedVal));
    return 0;
}`,
      cppCode: `#include <iostream>
#include <string>
using namespace std;

struct Academic { int sem; float pct; string grade; };
struct Contact  { string mobile; string email; };
struct Student  { string enroll; string name; Academic ac; Contact ct; };

struct PaddedA  { char a; int b; char c; };
struct PackedB  { int b; char a; char c; };
union SharedVal { int i; float f; char c; };

void showStudent(const Student *s) {
    cout << s->enroll << " | " << s->name << " | Sem " << s->ac.sem
         << " | " << s->ac.pct << "% (" << s->ac.grade << ") | " << s->ct.email << "\\n";
}

int main() {
    Student st = {"24CE001", "Amit Patel", {1, 86.40f, "A+"}, {"9876543210", "amit@gmail.com"}};
    showStudent(&st);

    cout << "\\nsizeof(PaddedA) = " << sizeof(PaddedA) << " bytes\\n";
    cout << "sizeof(PackedB) = " << sizeof(PackedB) << " bytes\\n";
    cout << "sizeof(SharedVal union) = " << sizeof(SharedVal) << " bytes\\n";
    return 0;
}`,
      sampleIO: `24CE001 | Amit Patel | Sem 1 | 86.40% (A+) | amit@gmail.com

sizeof(PaddedA) = 12 bytes
sizeof(PackedB) = 8 bytes
sizeof(SharedVal union) = 4 bytes`,
      viva: [
        { q: "Why do `PaddedA` and `PackedB` have different sizes?", a: "CPUs align `int` members to 4-byte boundaries. Placing `char` between `int` inserts padding bytes, whereas grouping larger members first minimizes wasted alignment space." }
      ]
    },
    {
      id: "cpf-p11",
      setNo: 11,
      co: "CO7",
      title: "Error Handling & Persistent File Operations (Backup & Seek)",
      aim: "Handle division-by-zero and missing file errors safely, then store, read, back up (`Document.txt` → `BackupDocument.txt`), and randomly access records using `ftell`/`fseek`/`rewind` (or `tellg`/`seekg`).",
      tasks: [
        "Guard against division by zero and failed file open.",
        "Create, write, read, copy to backup file, and reposition file pointer."
      ],
      cCode: `#include <stdio.h>

int main(void) {
    FILE *fp = fopen("Document.txt", "w");
    if (!fp) { printf("Error: Unable to create Document.txt\\n"); return 1; }
    fprintf(fp, "Programming Fundamentals Laboratory\\nFile Handling Practical\\n");
    fclose(fp);

    fp = fopen("Document.txt", "r");
    FILE *bk = fopen("BackupDocument.txt", "w");
    if (!fp || !bk) { printf("Error: File open failed.\\n"); return 1; }

    int ch;
    while ((ch = fgetc(fp)) != EOF) fputc(ch, bk);

    printf("Position at EOF (ftell): %ld bytes\\n", ftell(fp));
    fseek(fp, 0, SEEK_SET);
    char line[80];
    if (fgets(line, sizeof(line), fp)) printf("First line: %s", line);

    fclose(fp);
    fclose(bk);
    printf("BackupDocument.txt created successfully.\\n");
    return 0;
}`,
      cppCode: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream out("Document.txt");
    if (!out) { cout << "Error: Unable to create Document.txt\\n"; return 1; }
    out << "Programming Fundamentals Laboratory\\nFile Handling Practical\\n";
    out.close();

    ifstream in("Document.txt");
    ofstream bk("BackupDocument.txt");
    if (!in || !bk) { cout << "Error: File open failed.\\n"; return 1; }

    bk << in.rdbuf();
    in.clear();
    in.seekg(0, ios::end);
    cout << "File size (tellg): " << in.tellg() << " bytes\\n";

    in.seekg(0, ios::beg);
    string firstLine;
    getline(in, firstLine);
    cout << "First line: " << firstLine << "\\n";

    in.close();
    bk.close();
    cout << "BackupDocument.txt created successfully.\\n";
    return 0;
}`,
      sampleIO: `Position at EOF (ftell): 60 bytes
First line: Programming Fundamentals Laboratory
BackupDocument.txt created successfully.`,
      viva: [
        { q: "Why check `if (!fp)` / `if (!in)` before reading/writing?", a: "If the file does not exist or permissions block access, proceeding with an invalid stream causes crashes, silent failures, or undefined behavior." }
      ]
    }
  ],

  /* All 8 real C++ files copied verbatim from Sem-1/CPF/File Handling/ */
  fileHandlingExamples: [
    {
      file: "prog1.cpp",
      title: "Product Write & Read (ofstream / ifstream)",
      desc: "Writes product name and cost into `Product.txt` using `ofstream`, closes it, and reads them back using `ifstream`.",
      compile: "g++ prog1.cpp -o prog1 && ./prog1",
      code: `#include<iostream>
#include<fstream>
using namespace std;

int main()
{
string name,name1;
float cost,cost1;

cout<<"Enter Product Name:";
cin>>name;
cout<<"Enter Product Cost:";
cin>>cost;

ofstream outf ("Product.txt");

outf<<name<<endl;
outf<<cost<<endl;

outf.close();

ifstream inf("Product.txt");

inf>>name1;
inf>>cost1;

inf.close();

cout<<endl<<"Product Name:"<<name1<<endl;
cout<<endl<<"Product Cost:"<<cost1<<endl;
 
   return 0;
}`
    },
    {
      file: "prog2.cpp",
      title: "Multiple Sequential Files (country.txt & capital.txt)",
      desc: "Creates two text files (`country.txt` and `capital.txt`) sequentially with one `ofstream` object and reads both back using `getline()`.",
      compile: "g++ prog2.cpp -o prog2 && ./prog2",
      code: `#include<iostream>
#include<fstream>
using namespace std;
int main()
{

ofstream fout;
fout.open("country.txt");

fout<<"India"<<endl;
fout<<"United kingdom"<<endl;
fout<<"United states of America"<<endl;
fout.close();

fout.open("capital.txt");
fout<<"Delhi"<<endl;
fout<<"London"<<endl;
fout<<"Washington"<<endl;
fout.close();

char line[30];
  ifstream fin;
 fin.open("country.txt");
cout<<endl<<"Contents of country file"<<endl<<endl;
while(fin)
{
     fin.getline(line, 30);
     cout<<line<<endl;
}
fin.close();
fin.open("capital.txt");
cout<<endl<<"Contents of capital file"<<endl<<endl;
while(fin)
{
     fin.getline(line, 30);
     cout<<line<<endl;
}
fin.close();
}`
    },
    {
      file: "prog3.cpp",
      title: "Reading Two Files Simultaneously (EOF Check)",
      desc: "Opens `country.txt` and `capital.txt` together with two `ifstream` objects and pairs each country with its capital while checking `eof()`.",
      compile: "g++ prog3.cpp -o prog3 && ./prog3",
      code: `#include<iostream>
#include<fstream>
#include<stdlib.h>
using namespace std;
int main()
{
  char line[30];

  ifstream fin1,fin2;

  fin1.open("country.txt");
  fin2.open("capital.txt");


for(int i=1; i<=3; i++)
{
  if(fin1.eof()==1)
   {
         cout<<"Exit from country"<<endl;
         exit(1);
   }

     fin1.getline(line, 30);
     cout<<"Capital of "<<line<<endl;
  if(fin2.eof()==1)
   {
         cout<<"Exit from capital"<<endl;
         exit(1);
   }

     fin2.getline(line, 30);
     cout<<line<<endl;
}
fin1.close();
fin2.close();
return 0;
}`
    },
    {
      file: "getput.cpp",
      title: "Character-by-Character I/O (put() & get())",
      desc: "Demonstrates `fstream` character writing with `put()` and reading with `get()` on `Text.txt`.",
      compile: "g++ getput.cpp -o getput && ./getput",
      code: `#include<iostream>
#include<fstream>
#include<string.h>
using namespace std;
int main()
{
    char string[30],ch;

    int len , i;

    cout<<"Enter a string: ";
    cin>>string;

    len = strlen(string);

    fstream file;

    cout<<endl<<"Opening the 'Text' file and storing string in it"<<endl;


    file.open("Text.txt", ios::out);

    for(i=0;i<len;i++)
    {
        file.put(string[i]);
    }
    file.close();

      file.open("Text.txt", ios::in);

    cout<<"Reading the file contents: ";
    while(file)
    {
        ch=file.get();
        cout<<ch;
    }
    file.close();
    return 0;
}`
    },
    {
      file: "readwrite.cpp",
      title: "Binary File I/O (write() & read())",
      desc: "Serializes a `float[4]` array directly to a binary file `BINARY` using `ios::binary`, clears memory, and recovers exact values via `read()`.",
      compile: "g++ readwrite.cpp -o readwrite && ./readwrite",
      code: `#include <iostream>
#include <fstream>
#include <iomanip>
using namespace std;

const char *filename = "BINARY";

int main()
{
    float height[4] = {175.5, 153.0, 167.25, 160.70};

    // Writing data into binary file
    ofstream outfile;
    outfile.open(filename, ios::binary);

    outfile.write((char *) &height, sizeof(height));

    outfile.close();

    // Clear array from memory
    for(int i = 0; i < 4; i++)
    {
        height[i] = 0;
    }

    // Reading data from binary file
    ifstream infile;
    infile.open(filename, ios::binary);

    infile.read((char *) &height, sizeof(height));

    // Display the recovered data
    for(int i = 0; i < 4; i++)
    {
        cout.setf(ios::showpoint);

        cout << setw(10) << setprecision(2)
             << fixed << height[i];
    }

    infile.close();

    return 0;
}`
    },
    {
      file: "tellp.cpp",
      title: "Put Pointer Tracking (tellp())",
      desc: "Tracks the current write cursor position using `tellp()` after writing `Hello` (5) and ` World` (11).",
      compile: "g++ tellp.cpp -o tellp && ./tellp",
      code: `#include<iostream>
#include<fstream>
using namespace std;
int main()
{
    ofstream fout("demo.txt", ios::out);
    fout << "Hello";
    cout << "Position: " << fout.tellp() << endl;
    fout << " World";
    cout << "Position: " << fout.tellp() << endl;
    fout.close();
     return 0;
}`
    },
    {
      file: "tellseek.cpp",
      title: "Random Access (tellp, tellg, seekg, seekp)",
      desc: "Reads and overwrites byte index 6 inside `demo.txt` (`HELLO WORLD` → `HELLO CORLD`) using both get and put pointers.",
      compile: "g++ tellseek.cpp -o tellseek && ./tellseek",
      code: `#include <iostream>
#include <fstream>
using namespace std;

int main()
{
    fstream file("demo.txt", ios::in | ios::out | ios::trunc);

    file << "HELLO WORLD";

    cout << "tellp(): " << file.tellp() << endl;

    file.seekg(0, ios::beg);
    cout << "tellg(): " << file.tellg() << endl;

    file.seekg(6, ios::beg);
    char ch;
    file.get(ch);
    cout << "Character at position 6: " << ch << endl;

    file.seekp(6, ios::beg);
    file << "C";

    file.flush();

    file.seekg(0, ios::beg);
    char data[20];
    file.getline(data, 20);

    cout << "Final file content: " << data << endl;

    file.close();
    return 0;
}`
    },
    {
      file: "cmdo.cpp",
      title: "Command-Line Arguments File Split (argc / argv)",
      desc: "Accepts two output filenames via `argv[1]` and `argv[2]`, splits odd/even integers from `{11..99}` into separate files, and displays both.",
      compile: "g++ cmdo.cpp -o cmdo && ./cmdo odd.txt even.txt",
      code: `#include<iostream>
#include<fstream>
#include<stdlib.h>

using namespace std;

int main(int argc,char*argv[])
{
    int number[9]={11,22,33,44,55,66,77,88,99};
    if(argc !=3)
    {
        cout << " argc = " << argc << "\\n";
        cout<<"error in arguments \\n";
        exit(1);
    }
    ofstream fout1,fout2;
    fout1.open(argv[1]);
    if(fout1.fail())
    {
        cout<<"could not open the file"
        << argv[1]<<"\\n";
        exit(1);
    }
    fout2.open(argv[2]);
    if(fout2.fail())
    {
        cout<<"could not open the file"
        << argv[2]<<"\\n";
        exit(1);
    }
    for(int i=0;i<9;i++)
    {
        if(number[i]%2==0)
           fout2<<number[i] <<" ";
        else
           fout1<<number[i] << " ";
    }
    fout1.close();
    fout2.close();
    ifstream fin;
    char ch;
    for(int i=1;i<argc;i++)
    {
        fin.open(argv[i]);
        cout<<"content of "<<argv[i]<<"\\n";
        do
        {
            fin.get(ch);
            cout<<ch;
        }
        while(fin);
        cout<<"\\n\\n";
        fin.close();
    }
  return 0;
}`
    }
  ],

  chapters: [
    {
      num: "01",
      title: "Problem Solving & Algorithmic Reasoning",
      source: "Chapter_1.pptx · 48 slides",
      topics: ["Problem Interpretation", "Problem Decomposition", "Step-Wise Refinement", "Algorithms", "Flowcharts", "Pseudocode", "Test Case Design", "Manual Tracing & Debugging", "Logic Refinement"]
    },
    {
      num: "02",
      title: "Programming Paradigms & Processing Concepts",
      source: "Chapter_2.pptx · 92 slides",
      topics: ["Procedural vs OOP", "Meta & Reflective Paradigms", "Machine / Assembly / High-Level Languages", "Language Hierarchy & Processors", "Preprocessor, Compiler, Assembler, Linker, Loader"]
    },
    {
      num: "03",
      title: "Programming Constructs & Control Flow",
      source: "Chapter_3.pptx · 139 slides",
      topics: ["Binary Representation", "Data Types, Variables & Constants", "Identifiers & Memory Binding", "Statements & Expression Evaluation", "if / else-if / switch-case", "for / while / do-while Loops", "Arrays & Strings"]
    },
    {
      num: "04",
      title: "Programming Modularization & Functions",
      source: "Chapter_4_Programming_Modularization.pptx · 56 slides",
      topics: ["Why Modularization?", "Built-in vs User-defined Functions", "Call by Value vs Call by Reference", "Local, Global & Block Scope", "Variable Lifetime", "Function Overloading (C++)", "Recursion"]
    },
    {
      num: "05",
      title: "Data Organization & Memory Management",
      source: "Chapter_5_Data_Organization_and_Memory_Management (1).pptx · 52 slides",
      topics: ["Address vs Value", "Pointers (`&` and `*`)", "Offset-Based Pointer Arithmetic", "Arrays & Pointers", "Stack vs Heap Memory", "Dynamic Allocation (`malloc`/`free`, `new`/`delete`)", "Multi-Level Pointers"]
    },
    {
      num: "06",
      title: "Data Modeling (Structures & Unions)",
      source: "Chapter6_Data_Modeling_Interactive.pptx · 37 slides",
      topics: ["Composite Data Types", "Structures (`struct`)", "Nested Structures & Array of Structs", "Pointer to Structure (`->`)", "Shared Memory (`union`)", "Struct vs Union", "Padding & Alignment (`sizeof`)"]
    },
    {
      num: "07",
      title: "Advanced Concepts & Memory Safety",
      source: "Chapter7_Advanced_Concepts.pptx · 45 slides",
      topics: ["Compile-Time vs Run-Time Memory", "Memory Leaks & Fixes", "Arithmetic & Buffer Overflow", "Pointer Aliasing", "Null & Dangling Pointers", "Safe Error Handling"]
    },
    {
      num: "++",
      title: "File Management in C++ (Stream Classes)",
      source: "Mayuri File management in c++.pptx · 69 slides",
      topics: ["Stream Classes (`ifstream`, `ofstream`, `fstream`)", "Buffers & File Modes", "Opening & Closing Files", "Character & Binary I/O (`get`/`put`, `read`/`write`)", "`tellg`, `tellp`, `seekg`, `seekp`", "Command-Line Arguments"]
    }
  ]
};
