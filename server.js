const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname)); // Serve static files

app.post('/signup', (req, res) => {
    const signup = req.body;
    const filePath = path.join(__dirname, 'signups.json');
    let signups = [];
    if (fs.existsSync(filePath)) {
        signups = JSON.parse(fs.readFileSync(filePath));
    }
    signups.push(signup);
    fs.writeFileSync(filePath, JSON.stringify(signups, null, 2));
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

<script>
const form = document.getElementById('signupForm');
const msg = document.getElementById('signupMessage');
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const data = {
        name: form.name.value,
        email: form.email.value,
        age: form.age.value,
        experience: form.experience.value
    };
    const res = await fetch('https://script.google.com/macros/s/AKfycbxqID1etH0FNcq2kIY00aiU64k-7LMJjoreOEu0oiLWnZkSCBiIoA2M6HGx-OJl72vQ/exec', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
        msg.textContent = "¡Registro exitoso!";
        form.reset();
    } else {
        msg.textContent = "Hubo un error. Intenta de nuevo.";
    }
});
</script>