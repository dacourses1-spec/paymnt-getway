// Local webhook server using Express
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { createPaymentLink, verifyWebhookSignature, processWebhook } = require('./wayl-api');

const app = express();
const PORT = 3001;
const WEBHOOK_SECRET = 'my-webhook-secret-key-12345';

app.use(cors());
app.use(bodyParser.json());



// Store payment statuses (in production, use a database)
const paymentStatuses = {};



app.post("/webhook", (req,res)=>{

    // createPaymentLink
    // sign
    // processWebhook

});



// Proxy endpoint to create payment links (solves CORS issue)
app.post('/api/create-link', async (req, res) => {
    const result = await createPaymentLink(req.body);
    
    if (result.success) {
        res.json(result.data);
    } else {
        res.status(result.status || 500).json(result.data);
    }
});
app.listen(PORT, () => {
    console.log(`🚀 Webhook server running on http://localhost:${PORT}`);
    console.log(`📡 Webhook endpoint: http://localhost:${PORT}/webhook`);
});


app.get("/webhook" , (req,res)=>{
    res.json(
       {
         message:"webhook endpoint is active",
         method:"POST",
         url:"/webhook"
       })
})