require('dotenv').config();

const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const app = express();

const adapter = new PrismaPg({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
});

const prisma = new PrismaClient({ adapter });

app.get('/', (req, res) => {
  res.send('Boujee API running ');
});

app.get('/restaurants', async (req, res) => {
  const restaurants = await prisma.restaurant.findMany();
  res.json(restaurants);
});

// GET restaurant + full menu
app.get('/restaurant/:slug', async (req, res) => {
  const restaurant = await prisma.restaurant.findUnique({
    where: { slug: req.params.slug },
    include: {
      menu: {
        include: {
          menu_category: {
            include: {
              menu_item: true
            }
          }
        }
      }
    }
  });

  res.json(restaurant);
});

app.listen(4000, () => {
  console.log('Server running at http://localhost:4000');
});