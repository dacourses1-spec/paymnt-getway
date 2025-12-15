const { verifyWebhookSignature, processWebhook } = require('../wayl-api');

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'my-webhook-secret-key-12345';
        const signature = req.headers['x-wayl-signature'] || req.body.signature;
        
        if (signature) {
            const isValid = verifyWebhookSignature(req.body, signature, WEBHOOK_SECRET);
            if (!isValid) {
                console.warn('⚠️ Invalid webhook signature');
            }
        }
        
        const webhookData = processWebhook(req.body);
        
        if (webhookData.isComplete) {
            console.log(`✅ Payment completed: ${webhookData.referenceId}`);
        }
        
        return res.status(200).json({ received: true });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

