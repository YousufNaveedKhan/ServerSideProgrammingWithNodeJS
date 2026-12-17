# Lecture 19 — Assignment: ML Practice & Ethics

`01-ml-demo.js` ki copy bana kar `my-ml.js` banayen.

## Task 1 — Naya dataset (regression)
Apna dataset banayen: **sleep hours** (4 se 9) aur us din ke **focus score** (0-100), kam az kam 7 records. `SimpleLinearRegression` se model train karein aur print karein:

- Learned line (slope aur intercept 2 decimals tak)
- 7.5 ghante neend par predicted focus score

## Task 2 — Chautha course (kNN)
Recommendation demo mein ek **4th course "Cyber Security"** shamil karein: ek aur interest score `security` (ab har student ke 4 numbers: web, data, design, security). Har course ke kam az kam 3 students banayen (total 12). Phir 4 naye students ke liye course predict karke yeh format mein print karein:

```
Ali (web 8, data 3, design 3, security 2) -> Web Development
...
```

Chaaron courses ka kam az kam ek student predict hona chahiye.

## Task 3 — k badal kar dekhein
`k` ko 1, 3 aur 5 karein. Kya kisi naye student ka recommendation badla? Likhein kyun (ya kyun nahi).

## Task 4 — Ethics (case study)
> Ek university ek AI model banati hai jo purane students ke data (attendance, marks, ghar ka ilaqa) se predict karta hai ke kaun sa student fail hoga, aur "high risk" students ki scholarship khud-ba-khud rok deti hai.

Apne alfaaz mein jawab dein (har point 2-3 lines):

1. Is system mein **bias** kahan se aa sakta hai?
2. **Privacy aur consent** ka kya masla hai?
3. Aap isay kaise behtar banayenge? (kam az kam 3 cheezein: transparency, insaan ki nigrani, appeal ka haq... )

## Task 5 — Chhote jawab
1. Regression aur classification mein farq? Har ek ki ek misal.
2. Training data ki range se bahar prediction kyun khatarnak hai?
3. Kab AIaaS chunenge aur kab local ML? Do-do misalein.

## Submit Karein
- `my-ml.js` aur uske output ka screenshot
- Task 3, 4, 5 ke jawab
