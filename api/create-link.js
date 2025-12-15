const { createPaymentLink } = require('../wayl-api');

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        const result = await createPaymentLink(req.body);
        
        if (result.success) {
            return res.status(200).json(result.data);
        } else {
            return res.status(result.status || 500).json(result.data);
        }
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

