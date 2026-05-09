import express from 'express';

const app = express();

app.get('/', (req, res) => {
const data = [
    {
        id: 1,
        name: 'John Doe',
    },
    {
        id: 2,
        name: 'Jane Smith',
    },
    {
        id:3,
        name:'Alice Johnson',
    }
]

res.send(data);

});



export default app;