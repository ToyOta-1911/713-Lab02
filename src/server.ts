import express, { Request, Response } from 'express'
const app = express()
const port = 3000
interface Event {
  id: number;
  category: string;
  title: string;
  description: string;
  location: string;
  date: string;
  time: string;
  petsAllowed: boolean;
  organizer: string;
}
const events: Event[] = [
  {
    id: 1,
    category: "Music",
    title: "Concert",
    description: "A live concert",
    location: "London",
    date: "2021-07-01",
    time: "19:00",
    petsAllowed: false,
    organizer: "Live Nation",
  },
  {
    id: 2,
    category: "Art",
    title: "Modern Art Exhibition",
    description: "An exhibition showcasing modern art pieces",
    location: "Paris",
    date: "2021-08-15",
    time: "10:00",
    petsAllowed: true,
    organizer: "ArtWorld",
  },
  {
    id: 3,
    category: "Sports",
    title: "Marathon 2021",
    description: "City-wide marathon event",
    location: "New York",
    date: "2021-09-10",
    time: "06:00",
    petsAllowed: false,
    organizer: "NYC Runners Club",
  },
  {
    id: 4,
    category: "Technology",
    title: "Tech Conference",
    description: "Conference discussing emerging technologies",
    location: "San Francisco",
    date: "2021-10-05",
    time: "09:00",
    petsAllowed: false,
    organizer: "Tech Innovators",
  },
  {
    id: 5,
    category: "Food",
    title: "Gourmet Festival",
    description: "Food tasting event with chefs from around the world",
    location: "Tokyo",
    date: "2021-11-20",
    time: "12:00",
    petsAllowed: true,
    organizer: "Taste of Tokyo",
  },
  {
    id: 6,
    category: "Education",
    title: "Coding Bootcamp",
    description: "A full-day workshop for beginner programmers",
    location: "Berlin",
    date: "2021-12-01",
    time: "08:30",
    petsAllowed: false,
    organizer: "Code Academy",
  },
];


app.get('/', (req: Request, res: Response) => {
      const id = req.query.id;
    const output = `id: ${id}`;
    let returnObj = {
        name: 'test',
        age: 20,
        address: 'Thai'
    }
    res.send(returnObj);
    res.send(output);


})
 app.get("/", (req, res) => {
  res.json(events);
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`)
})


