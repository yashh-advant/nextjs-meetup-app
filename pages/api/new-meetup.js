const { MongoClient } = require('mongodb');

export default async function handler(req, res) {
  if (req.method == 'POST') {
    const data = req.body;

    console.log(data);

    const client = await MongoClient.connect(
      process.env.MONGODB_URI
    );
    const db = client.db();

    const meetupCollections = db.collection('meetups');
    const result = await meetupCollections.insertOne(data);

    console.log(result);

    client.close();

    res.status(201).json({ message: 'Meetup inserted' });
  }
}
