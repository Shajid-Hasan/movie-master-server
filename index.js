const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT || 3000

// MIDDLEWARE 
app.use(cors())
app.use(express.json())

const uri = "mongodb+srv://moviesdbUser:gN1ktvymM7oiotnG@cluster0.ddzxozm.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

app.get('/', (req, res) => {
    res.send('Movie Server Is Running Fine')
})

async function run() {
    try {
        await client.connect();

        // CREATE DB
        const db = client.db('movie_db')
        const moviesCollection = db.collection('movies');
        const posterCollection = db.collection('poster');
        const usersCollection = db.collection('users');

        // USERS GET ALL API
        app.get('/users', async (req, res) => {
            const cursor = usersCollection.find()
            const result = await cursor.toArray()
            res.send(result);
        })

        // USERS GET ONE API
        app.get('/users/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await usersCollection.findOne(query)
            res.send(result)
        })

        // USERS POST API
        app.post('/users', async (req, res) => {
            const newUser = req.body
            const email = req.body.email;
            const query = {email: email}
            const existingUser = await usersCollection.findOne(query)

            if(existingUser){
                res.send({
                    message : 'user already exist, do not need to insert again'
                })
                return
            }
            
            const result = await usersCollection.insertOne(newUser)
            res.send(result)
        })

        // MOVIE COLLECTION API

        // GET ALL MOVIES API
        app.get('/movies', async (req, res) => {
            const cursor = moviesCollection.find()
            const result = await cursor.toArray()
            res.send(result);
        })

        // GET ONE MOVIES API
        app.get('/movies/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await moviesCollection.findOne(query)
            res.send(result)
        })

        // POST ONE MOVE API
        app.post('/movies', async (req, res) => {
            const newMovie = req.body;
            const result = await moviesCollection.insertOne(newMovie);
            res.send(result);
        })

        // UPDATE MOVIE API
        app.patch('/movies/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const updatedMovie = req.body;
            const update = {
                $set: updatedMovie
            }
            const result = await moviesCollection.updateOne(query, update)
            res.send(result)
        })

        // DELETE MOVIE API
        app.delete('/movies/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await moviesCollection.deleteOne(query)
            res.send(result)
        })

        // POSTER COLLECTION API
        
        // GET POSTER API
        app.get('/poster', async (req, res) => {
            const cursor = posterCollection.find()
            const result = await cursor.toArray()
            res.send(result)
        })

        // GET ONE POSTER API
        app.get('/poster/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await posterCollection.findOne(query)
            res.send(result)
        })

        // POST POSTER API
        app.post('/poster', async (req, res) => {
            const newPoster = req.body;
            const result = await posterCollection.insertOne(newPoster);
            res.send(result);
        })

        // UPDATE POSTER API
        app.patch('/poster/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const updatePoster = req.body;
            const update = {
                $set: updatePoster
            }
            const result = await posterCollection.updateOne(query, update)
            res.send(result)
        })

        // DELETE POSTER API
        app.delete('/poster/:id', async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await posterCollection.deleteOne(query)
            res.send(result)
        })


        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
})
