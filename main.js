const reportGenerator = require('./reportGenerator');

const exampleData = {
    title: 'Monthly Report',
    date: '2023-10-01',
    content: 'This is the content of the monthly report.'
};

console.log(reportGenerator.generateReport(exampleData));