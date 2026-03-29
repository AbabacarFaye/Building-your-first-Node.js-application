
function generateReport(name, scores) {
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const status = average >= 10 ? 'pass' : 'fail';
    
    return `Report for ${name}: Average Score: ${average}, Status: ${status}`;
}

