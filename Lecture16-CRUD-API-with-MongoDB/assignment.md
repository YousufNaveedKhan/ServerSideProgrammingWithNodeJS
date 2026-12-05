# Lecture 16 — Assignment: Books API with MongoDB

Lecture 11 ki **Books API** ab MongoDB ke sath banayen (`books-api.js`, port 3000). Database `nodejs_course`, collection `books`.

## Endpoints

| Method | URL | Kaam | Kamyab status |
|---|---|---|---|
| GET | `/books` | Saari books. Filters: `?author=Ali Raza` aur/ya `?maxPrice=500` | 200 |
| GET | `/books/count` | `{"count": <tadad>}` | 200 |
| GET | `/books/:id` | Ek book | 200 |
| POST | `/books` | Nayi book (`title`, `author`, `price`) | **201** |
| PUT | `/books/:id` | Poori book update | 200 |
| DELETE | `/books/:id` | Book hatana | **204** |

> **Tarteeb ka dhyan:** `/books/count` route `/books/:id` se **pehle** likhein, warna `count` ko id samajh liya jayega.

## Qaide

1. `title`, `author` khali nahi, `price` number aur `0` se zyada. Warna **400** `{"error":"Invalid book data"}`
2. Ghalat shakl ki id (`/books/abc`) → **400** `{"error":"Invalid id"}`
3. Valid id lekin book nahi → **404** `{"error":"Book not found"}`
4. Toota hua JSON → **400** `{"error":"Invalid JSON"}`
5. Database na chale tou server shuru hi na ho, saaf message aaye

## Expected Output

| Request | Status | Jawab |
|---|---|---|
| `POST /books` `{"title":"Node Guide","author":"Ali Raza","price":450}` | 201 | `{"_id":"...","title":"Node Guide","author":"Ali Raza","price":450}` |
| `POST /books` `{"title":"X","author":"Y","price":-5}` | 400 | `{"error":"Invalid book data"}` |
| `GET /books/count` | 200 | `{"count":1}` (pehli book ke baad) |
| `GET /books?maxPrice=400` | 200 | `[]` |
| `GET /books/abc` | 400 | `{"error":"Invalid id"}` |

## Persistence Test

Server restart karein — `GET /books` mein books wahin honi chahiyen.

## Chhote Jawab

1. `/books/count` ko `/books/:id` ke baad likhein tou kya hota hai aur kyun?
2. Invalid id par 400 aur missing id par 404 mein farq kyun?

## Submit Karein

- `books-api.js`
- Postman screenshots: 201, 400 (validation), 400 (invalid id), count
- Restart ke baad `GET /books` ka screenshot
- Chhote jawab
