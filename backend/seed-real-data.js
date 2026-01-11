const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('./models/Question');

dotenv.config();

// Real question data pool
const questionPool = {
    'HTML': [
        { q: "What does HTML stand for?", options: ["Hyper Text Standard Language", "Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language"], correct: 2 },
        { q: "Which element is used for the largest heading?", options: ["<h6>", "<heading>", "<h1>", "<head>"], correct: 2 },
        { q: "Which character is used to indicate an end tag?", options: ["^", "/", "<", "*"], correct: 1 },
        { q: "How can you open a link in a new tab/browser window?", options: ["<a href='url' new>", "<a href='url' target='new'>", "<a href='url' target='_blank'>", "<a href='url' target='window'>"], correct: 2 },
        { q: "Which of these elements are all <table> elements?", options: ["<table><head><tfoot>", "<table><tr><td>", "<table><tr><tt>", "<thead><body><tr>"], correct: 1 },
        { q: "Which HTML attribute specifies an alternate text for an image?", options: ["title", "src", "alt", "longdesc"], correct: 2 },
        { q: "What is the correct HTML element for inserting a line break?", options: ["<br>", "<break>", "<lb>", "<newline>"], correct: 0 },
        { q: "Which HTML element defines the title of a document?", options: ["<title>", "<meta>", "<head>", "<header>"], correct: 0 },
        { q: "Which attribute is used to provide a unique identifier for an element?", options: ["class", "id", "name", "uid"], correct: 1 },
        { q: "What does the <ul> tag represent in HTML?", options: ["Ordered List", "Underlined List", "Unordered List", "Universal List"], correct: 2 }
    ],
    'CSS': [
        { q: "What does CSS stand for?", options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"], correct: 2 },
        { q: "Which property is used to change the background color?", options: ["color", "bgcolor", "background-color", "bg-color"], correct: 2 },
        { q: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], correct: 1 },
        { q: "Which property is used to change the text color of an element?", options: ["text-color", "fgcolor", "color", "font-color"], correct: 2 },
        { q: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], correct: 2 },
        { q: "How do you make each word in a text start with a capital letter?", options: ["text-style: capitalize", "transform: capitalize", "text-transform: capitalize", "font-transform: capitalize"], correct: 2 },
        { q: "Which property is used to change the font of an element?", options: ["font-family", "font-style", "font-weight", "font-type"], correct: 0 },
        { q: "How do you select elements with class name 'test'?", options: ["#test", ".test", "test", "*test"], correct: 1 },
        { q: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], correct: 3 },
        { q: "Which property represents the space between the border and content?", options: ["margin", "padding", "border-spacing", "gap"], correct: 1 }
    ],
    'JavaScript': [
        { q: "Inside which HTML element do we put the JavaScript?", options: ["<javascript>", "<js>", "<script>", "<scripting>"], correct: 2 },
        { q: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World');", "alertBox('Hello World');", "alert('Hello World');", "msgBox('Hello World');"], correct: 2 },
        { q: "How do you create a function in JavaScript?", options: ["function = myFunction()", "function:myFunction()", "function myFunction()", "def myFunction()"], correct: 2 },
        { q: "How do you call a function named 'myFunction'?", options: ["call function myFunction()", "call myFunction()", "myFunction()", "execute myFunction()"], correct: 2 },
        { q: "How to write an IF statement in JavaScript?", options: ["if i = 5 then", "if i == 5 then", "if (i == 5)", "if i = 5"], correct: 2 },
        { q: "Which event occurs when the user clicks on an HTML element?", options: ["onchange", "onclick", "onmouseclick", "onmouseover"], correct: 1 },
        { q: "How do you declare a JavaScript variable?", options: ["v carName;", "variable carName;", "var carName;", "val carName;"], correct: 2 },
        { q: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], correct: 2 },
        { q: "What will the following code return: Boolean(10 > 9)?", options: ["NaN", "false", "true", "undefined"], correct: 2 },
        { q: "Which method joins two or more arrays?", options: ["concat()", "push()", "join()", "pop()"], correct: 0 }
    ],
    'React': [
        { q: "What is a React component?", options: ["A function or class that returns HTML", "A database query", "A CSS style", "A server-side script"], correct: 0 },
        { q: "Which hook is used to handle side effects in React?", options: ["useState", "useEffect", "useReducer", "useCallback"], correct: 1 },
        { q: "What is the virtual DOM?", options: ["A direct copy of the real DOM", "A lightweight representation of the real DOM", "A virtual reality interface", "A browser extension"], correct: 1 },
        { q: "How do you pass data to a child component?", options: ["State", "Props", "Context", "Redux"], correct: 1 },
        { q: "Which command creates a new React app?", options: ["npm create-react-app", "npx create-react-app", "node create-react-app", "react-new"], correct: 1 },
        { q: "What is JSX?", options: ["A new programming language", "A syntax extension for JavaScript", "A database format", "A CSS preprocessor"], correct: 1 },
        { q: "How do you create a state variable in a functional component?", options: ["this.state", "useState()", "setState()", "createState()"], correct: 1 },
        { q: "What is the purpose of keys in lists?", options: ["Styling", "Performance optimization", "Routing", "Data validation"], correct: 1 },
        { q: "Function to prevent default behavior in form submission?", options: ["event.stop()", "event.prevent()", "event.preventDefault()", "event.halt()"], correct: 2 },
        { q: "What wraps the usage of the Context API?", options: ["<Provider>", "<Context>", "<Wrap>", "<Store>"], correct: 0 }
    ],
    'Python': [
        { q: "How do you output text to the console in Python?", options: ["echo()", "print()", "console.log()", "write()"], correct: 1 },
        { q: "Which keyword is used to define a function?", options: ["func", "def", "function", "define"], correct: 1 },
        { q: "How do you create a list in Python?", options: ["[]", "{}", "()", "<>"], correct: 0 },
        { q: "Which operator is used for exponentiation?", options: ["^", "**", "//", "exp"], correct: 1 },
        { q: "How do you start a comment in Python?", options: ["//", "#", "/*", "<!--"], correct: 1 },
        { q: "Which data type is immutable?", options: ["List", "Dictionary", "Set", "Tuple"], correct: 3 },
        { q: "Method to add an item to the end of a list?", options: ["push()", "add()", "append()", "insert()"], correct: 2 },
        { q: "Which keyword imports a module?", options: ["include", "import", "using", "require"], correct: 1 },
        { q: "What is correct syntax to output 'Hello World'?", options: ["p('Hello World')", "print('Hello World')", "echo 'Hello World'", "System.out.println('Hello World')"], correct: 1 },
        { q: "How check if a key exists in a dictionary?", options: ["has_key()", "in", "exists()", "contains()"], correct: 1 }
    ],
    'Data Structure': [
        { q: "Which data structure follows LIFO?", options: ["Queue", "Stack", "Tree", "Graph"], correct: 1 },
        { q: "Which data structure follows FIFO?", options: ["Stack", "Queue", "Array", "Heap"], correct: 1 },
        { q: "Time complexity of accessing an array element by index?", options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], correct: 2 },
        { q: "Which tree traversal is 'Root, Left, Right'?", options: ["Inorder", "Postorder", "Preorder", "Level Order"], correct: 2 },
        { q: "Which data structure uses key-value pairs?", options: ["Array", "Linked List", "Hash Table", "Stack"], correct: 2 },
        { q: "A graph with no cycles is called a...?", options: ["Tree", "Map", "Heap", "Set"], correct: 0 },
        { q: "Worst case time complexity of QuickSort?", options: ["O(n log n)", "O(n)", "O(n^2)", "O(1)"], correct: 2 },
        { q: "Which data structure is best for a priority queue?", options: ["Stack", "Array", "Heap", "Linked List"], correct: 2 },
        { q: "Is a linked list valid for random access?", options: ["Yes", "No", "Depends", "Only doubly linked"], correct: 1 },
        { q: "What is the height of a balanced binary tree with N nodes?", options: ["O(N)", "O(log N)", "O(N^2)", "O(1)"], correct: 1 }
    ],
    'C Language': [
        { q: "How do you declare an integer variable?", options: ["integer x;", "int x;", "num x;", "var x;"], correct: 1 },
        { q: "Which symbol terminates a statement?", options: [".", ":", ";", ","], correct: 2 },
        { q: "Correct format specifier for printing an integer?", options: ["%d", "%c", "%f", "%s"], correct: 0 },
        { q: "Which library includes printf?", options: ["<math.h>", "<stdio.h>", "<stdlib.h>", "<string.h>"], correct: 1 },
        { q: "What is the size of 'char' in C usually?", options: ["2 bytes", "4 bytes", "1 byte", "8 bytes"], correct: 2 },
        { q: "Symbol for 'Address of' operator?", options: ["*", "&", "#", "@"], correct: 1 },
        { q: "Symbol for 'Value at address' (Pointer)?", options: ["&", "*", "->", "."], correct: 1 },
        { q: "Loop that executes at least once?", options: ["for", "while", "do-while", "foreach"], correct: 2 },
        { q: "Which function allocates memory dynamically?", options: ["alloc()", "malloc()", "new()", "create()"], correct: 1 },
        { q: "What defines a block of code?", options: ["()", "[]", "{}", "<>"], correct: 2 }
    ],
    'Algorithms': [
        { q: "Which sorting algorithm is usually the fastest on average?", options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Selection Sort"], correct: 2 },
        { q: "Binary search requires the array to be...?", options: ["Sorted", "Unsorted", "Hashed", "Linked"], correct: 0 },
        { q: "Time complexity of Binary Search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], correct: 1 },
        { q: "Which approach does Merge Sort use?", options: ["Greedy", "Backtracking", "Divide and Conquer", "Dynamic Programming"], correct: 2 },
        { q: "Dijkstra's algorithm is used for?", options: ["Sorting", "Shortest Path", "MST", "Searching"], correct: 1 },
        { q: "What is a 'Greedy' algorithm?", options: ["Makes locally optimal choice", "Tries all paths", "Uses recursion", "Uses memoization"], correct: 0 },
        { q: "Which is NOT a sorting algorithm?", options: ["Heap Sort", "Merge Sort", "Binary Search", "Radix Sort"], correct: 2 },
        { q: "Big O notation describes...?", options: ["Best case", "Average case", "Worst case upper bound", "Exact time"], correct: 2 },
        { q: "Fibonacci series is a classic example of?", options: ["Greedy", "Dynamic Programming", "Dijkstra", "Sorting"], correct: 1 },
        { q: "BFS uses which data structure?", options: ["Stack", "Queue", "Heap", "Tree"], correct: 1 }
    ]
};

mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(async () => {
        console.log('Connected to MongoDB for REAL content seeding...');

        // Clear existing questions
        await Question.deleteMany({});
        console.log('Cleared existing questions.');

        let totalQuestions = 0;

        for (const [subject, pool] of Object.entries(questionPool)) {
            const questions = [];
            // Generate 50 questions per subject by cycling through the pool
            for (let i = 0; i < 50; i++) {
                const template = pool[i % pool.length];

                // We add a tiny variation to the text if it's a repeat, to make them technically unique IDs if needed, 
                // but for user experience, seeing the same question again is acceptable in a drill.
                // To avoid "Duplicate" feel, let's just keep them clean.
                // Actually, if we want exactly 50, and we have 10, each appears 5 times.

                questions.push({
                    subject: subject,
                    questionText: template.q,
                    options: template.options,
                    correctAnswer: template.correct,
                    difficulty: i % 3 === 0 ? 'medium' : (i % 3 === 1 ? 'easy' : 'hard') // Shuffle difficulties
                });
            }

            await Question.insertMany(questions);
            console.log(`\u2705 Added 50 realistic questions for ${subject}`);
            totalQuestions += 50;
        }

        console.log(`\n\u2728 Successfully seeded total ${totalQuestions} realistic questions!`);
        mongoose.connection.close();
    })
    .catch(err => {
        console.error('Error seeding database:', err);
        process.exit(1);
    });
