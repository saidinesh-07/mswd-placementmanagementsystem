// express
// cors  Cross Origin resourse sharing

const express = require ('express')
const cors = require ('cors')
const {MongoClient} = require('mongodb')
const bcrypt = require('bcrypt')

const app = new express();
app.use(express.json());
app.use(cors());

const client = new MongoClient('mongodb+srv://admin1:admin1@cluster0.sc7rjnp.mongodb.net/?retryWrites=true&w=majority');
client.connect();
//outer circle is cluster, inside cluster is db, inside db collection (mysql table), inside collection document(मयस्कल टेबल row ओर records)
const db = client.db("skill");
const col = db.collection("user");

//from browser default url triggering is get method         localhost:8000/home
//1st param is functoin, 2nd one is service function
app.get('/home', (req,res)=> {
        res.send("Home page - new page-2,3")
    }
) 


//client is sending req to server which needs to taken by server
app.post('/insert', async (req, res)=> {
                        req.body.password = await bcrypt.hash(req.body.password, 5) //password encrypted
                        console.log(req.body);
                        col.insertOne(req.body);
                        res.send("Data received");
                    }

) //evrey req will have header and body {header : , body : }

app.post('/check', async(req,res)=>{
    console.log(req.body);
    var result = await col.findOne({"name" : req.body.un})

    if (result!=null) {
        if (await bcrypt.compare(req.body.pw, result.password)){
            res.send(result);
        }

        else {
            res.send("tappu password ra edava")
        }
    }

    else {
        res.send("fail")
    }
})

app.get('/show', async (req, res) => {
    var result = await col.find().toArray();
    console.log(result);
    res.send(result);
})
//client react app is in port 3000
//any 3rd party appl. can be served by cors
app.listen(8081);

console.log("Server is running");