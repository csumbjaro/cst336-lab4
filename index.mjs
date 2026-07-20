import express from 'express';
import fetch from 'node-fetch';

const planets = (await import('npm-solarsystem')).default;
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

//routes
app.get('/', async (req, res) => {
    try {
        let apiKey = "7756a1e81f817c186cf57294e1c19b37b49c54b8f34e7c499ee0ce5cd86cd16e";
        let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=solar-system`;

        let response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Unsplash API error: ${response.status}`);
        }

        let data = await response.json();
        let randomImage = data.urls.full;

        res.render("index", { image: randomImage });

    } catch (error) {
        console.log(error);

        res.render("index", {
            image: "/img/solar-system.jpg"
        });
    }
});

app.get('/nasa', async (req, res) => {
    let url = `https://api.nasa.gov/planetary/apod?api_key=9mUzIkhlZCZaOoMfspg7jMmwZCZ4LiRHtkgkambD&date=2026-07-14`
    let response = await fetch(url)
    let data = await response.json();
    
    res.render("nasa", { nasaData: data})
})

app.get('/earth', (req, res) => {
    let planetEarth = planets.getEarth();
    console.log(planetEarth);
    res.render('earth', {planetEarth});
});

app.get('/planet', (req, res) => {
 let planetName = req.query.planetName;
 let planetInfo = planets[`get${planetName}`]();
 console.log(planetInfo);
 res.render('planet', { planetInfo, planetName });
});

app.listen(3000, () => {
   console.log('server started');
});



