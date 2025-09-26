//set up.. this is similar to when we use our default tags in html
const express = require('express');
//activates or tells this app variable to be an express server
const app = express();
const router = express.Router();

//start the web server.. app.listen(port number,function)
//app.listen(3000, function(){
    //console.log("Listening on port 4000")
//})

//making an API using routes
//routes are used to handle browser requests.
//They look like URLs. The difference is that when a broswer requests a  route, it is dynamically handles by using a function

//GET or a regular request when someone goes to http://localhost:3000/hello . when using a function and a route
//we almostalways have a parameter or handle a response and request

//app.get("/hello", function(req, res){
    //res.send("<h1>Hello Express</h1>")
//})

//app.get("/goodbye", function(req, res){
    //res.send("<h1>Goodbye, Express!</h1>")
//})

router.get("/songs", function(req, res){
    const songs = [
    {
        title: "We Found Love1",
        artist: "Rihanna",
        popularity: 10,
        releaseDate: new Date(2013, 11, 21),
        genre: ["electro house"]
    },
    {
        title: "Happy",
        artist: "Pharrell Williams",
        popularity: 10,
        releaseDate: new Date(2013, 11, 21),
        genre: ["soul", "new soul"]
    }
 ];


    res.json(songs);
});

//all requeests that usally use an API start with /api... so the URL would be localhost:3000/api/songs
app.use("/api", router)
app.listen(3000)

