const express = require('express');
const cors = require('cors');
const clinicalRoutes = require('./routes/clinicalRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', clinicalRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));