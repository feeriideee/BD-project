require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
const express = require('express');
const cors = require('cors');

const app = express();

var corsOptions = {
  origin: 'http://localhost:8081'
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require('./app/models');
db.sequelize.sync()
  .then(() => {
    console.log('Synced db.');
  })
  .catch((err) => {
    console.log('Failed to sync db: ' + err.message);
  });

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to flower-shop application.' });
});

require('./app/routes/goodsgroup.routes.js')(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0', // обязательно openapi 3.0.0, как в NOTE методички
    info: {
      title: 'Flower-Shop-APP API',
      version: '1.0.0',
      description: 'API документация для системы цветочного магазина',
    },
    servers: [
      {
        url: `http://localhost:6868`, // порт, по которому вы открываете API с Mac
      },
    ],
    components: {
      schemas: {
        Goods: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Роза красная' },
            article: { type: 'string', example: 'R-001' },
            certificate: { type: 'string', example: 'CERT-123' },
            country: { type: 'string', example: 'Russia' },
            description: { type: 'string', example: 'Сорт для теста' },
            goodsGroupId: { type: 'integer', example: 1 },
          },
        },
      },
    },
  },
  apis: ['./app/routes/*.routes.js'], // где искать JSDoc-комментарии
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});

require('./app/routes/goods.routes')(app);
require('./app/routes/pricelist.routes')(app);
require('./app/routes/pricelistitem.routes')(app);
require('./app/routes/sale.routes')(app);
require('./app/routes/saleitem.routes')(app);