
const express = require('express');

const app = express();

// Configure the server port
const PORT = process.env.PORT || 8080;

// Serve the HTML page
app.use(express.static('public'));

// API 1: Cloud Services
app.get('/api/services', (req, res) => {
    const services = [
        {
            serviceId: 1,
            serviceName: 'Amazon EC2',
            category: 'IaaS',
            pricingModel: 'Pay-as-you-go'
        },
        {
            serviceId: 2,
            serviceName: 'AWS Lambda',
            category: 'PaaS',
            pricingModel: 'Pay-per-request'
        },
        {
            serviceId: 3,
            serviceName: 'Amazon S3',
            category: 'IaaS',
            pricingModel: 'Pay-per-use'
        },
        {
            serviceId: 4,
            serviceName: 'Google Cloud Run',
            category: 'PaaS',
            pricingModel: 'Pay-as-you-go'
        }
    ];

    res.json(services);
});

// API 2: System Status
app.get('/api/status', (req, res) => {
    res.json({
        status: 'Operational',
        developer: 'Gopika P',
        environment: 'Cloud PaaS'
    });
});

// Start the server locally
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Cloud Catalog server running on port ${PORT}`);
    });
}

// Export the Express application for Vercel
module.exports = app;
