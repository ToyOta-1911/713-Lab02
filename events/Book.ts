import express, { Request, Response } from "express";

const app = express()
const port = 4000

/** Type / Interface ของหนังสือ */
interface Book {
  id: number;
  title: string;
  Author_name: string;
  description: string;
  groups: string[];
}

/** ตัวอย่างข้อมูลหนังสือในห้องสมุด */
const books: Book[] = [
  {
    id: 1,
    title: "Introduction to TypeScript",
    Author_name: "Somchai Dev",
    description: "พื้นฐานและแนวปฏิบัติที่ดีในการใช้งาน TypeScript",
    groups: ["Programming", "Web Development"]
  },
  {
    id: 2,
    title: "Modern JavaScript",
    Author_name: "Wanpen Kod",
    description: "ฟีเจอร์สมัยใหม่ของ JavaScript พร้อมตัวอย่างการใช้งาน",
    groups: ["Programming", "JavaScript"]
  },
  {
    id: 3,
    title: "Design Patterns Explained",
    Author_name: "Arthit Architect",
    description: "อธิบาย Design Patterns ที่นิยมใช้ในการพัฒนาซอฟต์แวร์",
    groups: ["Software Engineering", "Architecture"]
  },
  {
    id: 4,
    title: "History of Bangkok",
    Author_name: "Nicha Historian",
    description: "ประวัติความเป็นมาของกรุงเทพมหานครตั้งแต่อดีตจนปัจจุบัน",
    groups: ["History", "Local"]
  },
  {
    id: 5,
    title: "Beginner's Guide to Cooking",
    Author_name: "Pim Chef",
    description: "สูตรอาหารง่าย ๆ สำหรับผู้เริ่มต้น",
    groups: ["Cooking", "Lifestyle"]
  }
];

/** Endpoint: คืนค่าหนังสือทั้งหมด */
app.get("/", (_req: Request, res: Response) => {
  res.json(books);
});

/** Endpoint: คืนค่าหนังสือตาม id */
app.get("/", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.json(book);
});
 app.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find((event) => event.id === id);
    if (book) {
    res.json(book);
    } else {
    res.status(404).send("Event not found");
    }
});

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`)
})