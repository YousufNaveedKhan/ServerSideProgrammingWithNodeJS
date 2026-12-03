# Lecture 15 — Assignment: Products in MongoDB

`products.js` banayen jo MongoDB ke database `nodejs_course` ki collection `products` par kaam kare. Script shuru mein collection khali kare (`deleteMany({})`) taake har dafa output same aaye. Connection `try/catch/finally` mein ho.

## Steps

1. `insertMany` se yeh 5 products insert karein:

   | name | category | price | stock |
   |---|---|---|---|
   | Laptop | electronics | 85000 | 5 |
   | Mouse | electronics | 1200 | 40 |
   | Notebook | stationery | 150 | 200 |
   | Pen | stationery | 30 | 500 |
   | Headphones | electronics | 4500 | 0 |

2. Print karein: `Inserted: 5`
3. Sirf **electronics** products ke naam print karein, **price ke hisab se sasta pehle**
4. Woh products dhoondhein jinki `stock` `0` hai aur unke naam print karein (`Out of stock: ...`)
5. Sab se mehnga product (sort + limit 1) ka naam aur price print karein
6. `Notebook` ki price `150` se `180` karein (`updateOne` + `$set`)
7. **Sab** `stationery` products ki `stock` mein `50` ka izafa karein (`updateMany` + `$inc`)
8. `Headphones` delete karein
9. Aakhir mein baqi products ke naam aur total count print karein

## Expected Output

```
Inserted: 5
Electronics (cheapest first): Mouse, Headphones, Laptop
Out of stock: Headphones
Most expensive: Laptop (85000)
Notebook price updated: 180
Stationery stock increased for 2 products
Deleted: Headphones
Remaining (4): Laptop, Mouse, Notebook, Pen
```

*(Aakhri line mein products ki tarteeb wohi ho jis tarteeb se insert hue.)*

## Chhote Jawab

1. `find()` ke baad `.toArray()` kyun lagana parta hai?
2. `updateOne` mein `$set` na likhein tou kya hota hai? (Try karke dekhein.)

## Submit Karein

- `products.js`
- Output ka screenshot
- Compass ka screenshot jisme `products` collection nazar aaye
