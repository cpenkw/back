const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.send('<h2>Invalid input</h2><a href="/">Back</a>');
    }

    const bmi = weight / (height * height);
    let category = '';
    let color = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'blue';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 29.9) {
        category = 'Overweight';
        color = 'orange';
    } else {
        category = 'Obese';
        color = 'red';
    }

    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>BMI Result</title>
    <link rel="stylesheet" href="/style.css?v=2">
</head>
<body>

<div class="result-container">
    <h1>BMI Result</h1>
    <p>Your BMI: <strong>${bmi.toFixed(2)}</strong></p>
    <p style="color:${color}; font-size:24px; font-weight:bold;">
        Category: ${category}
    </p>
    <a href="/">Calculate again</a>
</div>

</body>
</html>
`);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

