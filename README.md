# Sabbir Hasan: পোর্টফোলিও

লাইভ সাইট: https://sabbir-portfolio-mu.vercel.app/

Next.js, React, Tailwind CSS আর PostgreSQL দিয়ে বানানো পোর্টফোলিও। ছবি, resume আর সার্টিফিকেট PostgreSQL-এ থাকে, `/admin` থেকে বদলানো যায়।

## চালানোর নিয়ম (Windows, Git Bash)

### ধাপ ১: PostgreSQL ইনস্টল (আগে থেকে থাকলে বাদ দিন)

```bash
winget install -e --id PostgreSQL.PostgreSQL.17 --interactive --accept-source-agreements --accept-package-agreements
```

ইনস্টলার খুললে **Next** চেপে যান। পাসওয়ার্ড চাইলে একটা দিন আর **মনে রাখুন**। Port `5432`-ই রাখুন। শেষে Stack Builder চালাতে বললে টিক তুলে দিন।

### ধাপ ২: প্যাকেজ ইনস্টল

Node.js 22.12 বা নতুন লাগবে।

```bash
npm install
```

### ধাপ ৩: সেটআপ

```bash
npm run setup
```

দুটো পাসওয়ার্ড চাইবে: ধাপ ১-এর PostgreSQL পাসওয়ার্ড, আর `/admin` পেজের জন্য নতুন একটা। বাকি সব (ডাটাবেজ, `.env`, CV-র চারটা সার্টিফিকেট) নিজে থেকেই হয়ে যাবে।

### ধাপ ৪: চালু করুন

```bash
npm run dev
```

ব্রাউজারে http://localhost:3000 খুলুন। পরের বার থেকে শুধু ধাপ ৪ লাগবে।

## পেজ

| ঠিকানা | কী আছে |
| --- | --- |
| `/` | ছবি, পরিচিতি, timeline, বর্তমান চাকরি, সর্বশেষ প্রজেক্ট, স্কিল, ডিগ্রি আর প্রথম দুটো সার্টিফিকেট |
| `/experience` | সব চাকরি |
| `/projects` | সব প্রজেক্ট |
| `/skills` | সব স্কিল |
| `/education` | সব শিক্ষাগত যোগ্যতা, ভাষা ও volunteering |
| `/certifications` | সব সার্টিফিকেট ও description |
| `/contact` | ইমেইল, LinkedIn ও GitHub |
| `/admin` | লগইন করে ছবি, resume ও সার্টিফিকেট বদলানো |

## কোথায় কী বদলাবেন

- ছবি, resume, সার্টিফিকেট: `/admin` পেজ থেকে
- বাকি সব লেখা: `lib/profile.js`। চাকরি, প্রজেক্ট আর শিক্ষার তালিকায় প্রথমটাই হোম পেজে দেখায়, তাই নতুনটা সবার উপরে লিখুন। Timeline নিজে থেকেই বদলাবে।
- রং: `app/globals.css`
- admin পাসওয়ার্ড ভুলে গেলে: আবার `npm run setup`। সার্টিফিকেট আর ছবি মুছবে না।

## যোগাযোগ অংশ

`/contact` পেজে আর বাকি সব পেজের নিচে থাকে, কোড `components/ContactDetails.jsx`-এ।

## টেস্ট

Playwright দিয়ে লেখা, `tests/site.spec.js` ফাইলে। আগে `npm run setup` করা থাকতে হবে। টেস্ট আলাদা schema ব্যবহার করে, আসল ডাটা বদলায় না।

```bash
npx playwright install chromium
npm test
```

## অনলাইনে দেওয়া

Next.js আর PostgreSQL চালায় এমন যেকোনো হোস্টে চলবে, যেমন সাইটের জন্য Vercel আর ডাটাবেজের জন্য Neon।

1. প্রজেক্টটা GitHub-এ দিন। `.env` যাবে না, `.gitignore`-এ দেওয়া আছে।
2. অনলাইনে একটা PostgreSQL ডাটাবেজ বানিয়ে তার connection string নিন।
3. হোস্টে এই environment variable-গুলো দিন: `DATABASE_URL` (ধাপ ২-এরটা), আর নিজের `.env` থেকে `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `JWT_SECRET`। নিজের ডোমেইন থাকলে `SITE_URL`-ও দিন।

টেবিল আর প্রথম চারটা সার্টিফিকেট সাইট প্রথমবার খুললে নিজে থেকেই তৈরি হবে। কম্পিউটারে যোগ করা ছবি বা সার্টিফিকেট অনলাইনের ডাটাবেজে যাবে না, ওখানকার `/admin` থেকে আবার যোগ করতে হবে।
