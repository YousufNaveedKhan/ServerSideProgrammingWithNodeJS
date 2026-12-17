# Lecture 08 — Email Sending with Nodemailer

## Is Lecture Mein Kya Seekhenge

1. Nodemailer kya hai aur Node.js se email kaise bheji jati hai
2. SMTP aur Gmail settings ki buniyadi samajh
3. Environment variables mein credentials kahan aur kyun rakhein
4. Practice mode aur real email mode ka farq
5. HTML email ka buniyadi structure

## 1. Nodemailer

Nodemailer Node.js package hai jo email send karta hai. Is lecture mein `nodemailer` aur Gmail transporter use kiya gaya hai:

```js
const nodemailer = require("nodemailer");
```

Pehli dafa package install karein:

```bash
npm install
```

## 2. Practice Mode

`APP_EMAIL` aur `APP_PASS` set na hon to code practice mode mein chalega. Practice mode asal email nahi bhejta; `jsonTransport` ek example mail object banata hai aur usay console par dikhata hai.

```bash
node 01-send-mail.js
```

Practice mode ki output shuru hoti hai:

```text
PRACTICE MODE:
```

## 3. Real Email Mode

Gmail credentials apni terminal environment ya `.env` setup ke zariye dein:

```env
APP_EMAIL=your-email@gmail.com
APP_PASS=your-app-password
MAIL_TO=receiver@example.com
```

Gmail password ke bajaye Google account ka **App Password** use karein. Regular account password akser SMTP ke liye kaam nahi karta.

> `APP_PASS` aur `.env` ko GitHub par kabhi upload na karein.

Real mode chalaane ka misal:

```bash
node --env-file=.env 01-send-mail.js
```

Real mode mein success par `Email Sent!` aur message ID print hoti hai. Error mein `Failed:` aur message print hota hai.

## 4. Mail Options

```js
const mailOptions = {
  from: APP_EMAIL,
  to: MAIL_TO,
  subject: "Welcome to our website",
  text: "We are testing our mailer app",
  html: "<h1>Welcome</h1>"
};
```

- `from`: email kis taraf se jayegi
- `to`: receiver
- `subject`: email ka subject
- `text`: plain-text alternative
- `html`: rich HTML body

## 5. Practical Flow

Code:

1. Environment se credentials read karta hai
2. Credentials na hon to practice transporter banata hai
3. Mail subject, text aur HTML banata hai
4. `sendMail()` se mail bhejta hai
5. Success ya error console par dikhata hai

## Common Questions / Confusions

**Q1. Practice mode mein email receiver ko sach mein milti hai?**
Nahi. Sirf JSON mail object banata aur dikhata hai.

**Q2. Gmail par login reject kyun hota hai?**
App Password, 2-Step Verification, ya Gmail security settings ki wajah se ho sakta hai.

**Q3. `.env` file har machine par chahiye?**
Haan; credentials machine ke mutabiq `.env` mein rakhi jati hain aur repo mein commit nahi hoti.

## Quick Recap

- Nodemailer email bhejne ke liye transporter aur mail options use karta hai
- Practice mode `jsonTransport` ke zariye bina email bheje test deta hai
- Real mode Gmail ke `APP_EMAIL` aur App Password use karta hai
- `MAIL_TO` receiver ka address hai
- Credentials aur App Password code ya GitHub mein na likhein

**Assignment:** [`assignment.md`](assignment.md)
