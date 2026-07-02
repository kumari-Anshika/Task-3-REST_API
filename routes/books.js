import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

let books = [];

// All routes here start with /books
router.get('/', (req, res) => {

    console.log(books);

    res.send(books);
});

router.post('/', (req, res) => {

    const book = req.body;

    books.push({ ...book, id: uuidv4() });

    res.send(`Book with the title ${book.title} added to the database!`);
});

// /books/:id
router.get('/:id', (req, res) => {

    const { id } = req.params;

    const foundBook = books.find((book) => book.id === id);

    res.send(foundBook);
});

router.delete('/:id', (req, res) => {

    const { id } = req.params;

    books = books.filter((book) => book.id !== id);

    res.send(`Book with the id ${id} deleted from the database.`);
});

router.patch('/:id', (req, res) => {

    const { id } = req.params;
    const { title, author } = req.body;

    const book = books.find((book) => book.id === id);

    if (title) {
        book.title = title;
    }

    if (author) {
        book.author = author;
    }

    res.send(`Book with the id ${id} has been updated.`);
});

router.put('/:id', (req, res) => {

    const { id } = req.params;
    const { title, author } = req.body;

    const book = books.find((book) => book.id === id);

    if (!book) {
        return res.status(404).send("Book not found");
    }

    book.title = title;
    book.author = author;

    res.send(`Book with the id ${id} has been updated.`);
});

export default router;