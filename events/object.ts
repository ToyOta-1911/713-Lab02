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
  {
    id: 7,
    category: "Technology",
    title: "Tech Conference",
    description: "A conference about the latest in technology",
    location: "San Francisco",
    date: "2021-12-05",
    time: "09:00",
    petsAllowed: false,
    organizer: "Tech World"
  },
  ];

// -------------------------------
//   Endpoint หลัก (filter ได้)
// -------------------------------
app.get("/", (req: Request, res: Response) => {
  const { category } = req.query;

  if (category) {
    const filtered = events.filter(
      (event) => event.category.toLowerCase() === String(category).toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(events);
});
 app.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const event = events.find((event) => event.id === id);
    if (event) {
    res.json(event);
    } else {
    res.status(404).send("Event not found");
    }
});
 app.post("/", (req, res) => {
    const newEvent: Event = req.body;
    newEvent.id = events.length + 1;
    events.push(newEvent);
    res.json(newEvent);
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`)
})
