import mongoose from "mongoose";
import Question from "./models/Question.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/quizdb";

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  await Question.deleteMany();

  await Question.insertMany([
    {
      question_id: "Q1",
      question_desc:
        "Do you feel it’s difficult to eat healthy while managing work and deadlines?",
      options: [
        { option_id: "R1", name: "Yes, very difficult", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Sometimes", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Not really", count: 0, color: "#FF6384" },
      ],
      flag: "active",
      image_path: "/uploads/Question01.jpg",
    },
    {
      question_id: "Q2",
      question_desc:
        "How mindful are you about your eating habits during work hours (snacking, meal timing, portion size)?",
      options: [
        { option_id: "R1", name: "Rarely mindful", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Sometimes mindful", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Very mindful", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question02.jpg",
    },
    {
      question_id: "Q3",
      question_desc:
        "Do you often face digestion-related issues (bloating, acidity, constipation, heaviness) that affect your comfort at work?",
      options: [
        { option_id: "R1", name: "Often", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Sometimes", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Rarely / Never", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question03.jpg",
    },
    {
      question_id: "Q4",
      question_desc:
        "How aware are you about the role of gut health in overall wellbeing (energy, immunity, mental health)?",
      options: [
        { option_id: "R1", name: "Very much", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "A little", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Not really", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question04.jpg",
    },
    {
      question_id: "Q5",
      question_desc:
        "Would you be open to making small, practical changes in your daily diet and lifestyle to improve digestion, energy, and productivity?",
      options: [
        { option_id: "R1", name: "Yes", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Maybe", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "No", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question05.png",
    },
    // Psychology Section
    {
      question_id: "Q6",
      question_desc: "How often do you feel stressed during a typical workweek?",
      options: [
        { option_id: "R1", name: "Rarely", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Sometimes", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Often", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Almost always", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question06.png",
    },
    {
      question_id: "Q7",
      question_desc:
        "Do you feel comfortable talking about mental health challenges at work?",
      options: [
        { option_id: "R1", name: "Yes", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "No", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Not sure", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question07.png",
    },
    {
      question_id: "Q8",
      question_desc: "What do you rely on most when stressed?",
      options: [
        { option_id: "R1", name: "Talking to friends/family", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Exercise", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Meditation", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Work distraction", count: 0, color: "#FFCD56" },
        { option_id: "R5", name: "Professional help", count: 0, color: "#9966FF" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question08.png",
    },
    {
      question_id: "Q9",
      question_desc: "Which topic interests you most in a mental health session?",
      options: [
        { option_id: "R1", name: "Stress management", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Work-life balance", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Sleep & mental health", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Dealing with anxiety", count: 0, color: "#FFCD56" },
        { option_id: "R5", name: "Resilience building", count: 0, color: "#9966FF" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question09.png",
    },
    {
      question_id: "Q10",
      question_desc:
        "Do you think your organization supports employee mental well-being?",
      options: [
        { option_id: "R1", name: "Strongly agree", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Agree", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Neutral", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Disagree", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question10.png",
    },
    // Nutrition Section
    {
      question_id: "Q11",
      question_desc: "How many days in a week do you eat home-cooked meals?",
      options: [
        { option_id: "R1", name: "0–2", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "3–4", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "5–6", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "All 7", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question11.png",
    },
    {
      question_id: "Q12",
      question_desc: "What is your biggest challenge in maintaining healthy eating?",
      options: [
        { option_id: "R1", name: "Lack of time", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Cravings", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Eating out", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Lack of knowledge", count: 0, color: "#FFCD56" },
        { option_id: "R5", name: "Cost", count: 0, color: "#9966FF" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question12.png",
    },
    {
      question_id: "Q13",
      question_desc: "How often do you skip breakfast?",
      options: [
        { option_id: "R1", name: "Never", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "1–2 times a week", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "3–4 times", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Almost daily", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question13.png",
    },
    {
      question_id: "Q14",
      question_desc: "Which nutrition topic would you like to learn more about?",
      options: [
        { option_id: "R1", name: "Weight management", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Healthy snacking at work", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Nutrition for energy & focus", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Managing lifestyle diseases (diabetes, BP)", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question14.png",
    },
    {
      question_id: "Q15",
      question_desc: "Do you take any dietary supplements regularly?",
      options: [
        { option_id: "R1", name: "Yes", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "No", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Occasionally", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question15.png",
    },
    // Lifestyle Section
    {
      question_id: "Q16",
      question_desc: "On average, how many hours of sleep do you get daily?",
      options: [
        { option_id: "R1", name: "Less than 5", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "5–6", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "7–8", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "More than 8", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question16.png",
    },
    {
      question_id: "Q17",
      question_desc:
        "How often do you engage in physical activity (walking, gym, sports, yoga)?",
      options: [
        { option_id: "R1", name: "Daily", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Few times a week", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Rarely", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Never", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question17.png",
    },
    {
      question_id: "Q18",
      question_desc: "Which factor most affects your lifestyle choices?",
      options: [
        { option_id: "R1", name: "Work pressure", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Family responsibilities", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Lack of motivation", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Lack of knowledge", count: 0, color: "#FFCD56" },
        { option_id: "R5", name: "Environment", count: 0, color: "#9966FF" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question18.png",
    },
    {
      question_id: "Q19",
      question_desc: "What’s your main motivation for lifestyle changes?",
      options: [
        { option_id: "R1", name: "Better energy", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Weight management", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Preventing illness", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Reducing stress", count: 0, color: "#FFCD56" },
        { option_id: "R5", name: "Longevity", count: 0, color: "#9966FF" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question19.png",
    },
    {
      question_id: "Q20",
      question_desc:
        "Do you feel your current lifestyle supports long-term health?",
      options: [
        { option_id: "R1", name: "Yes, mostly", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Partly", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "No", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question20.png",
    },
    // Functional Medicine Section
    {
      question_id: "Q21",
      question_desc: "Have you heard of “functional medicine” before this poll?",
      options: [
        { option_id: "R1", name: "Yes", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "No", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Heard but unsure what it means", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question21.png",
    },
    {
      question_id: "Q22",
      question_desc: "How often do you get preventive health check-ups?",
      options: [
        { option_id: "R1", name: "Once a year", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Every 2–3 years", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Rarely", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Never", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question22.png",
    },
    {
      question_id: "Q23",
      question_desc:
        "Do you believe the root cause of health issues is usually lifestyle-related?",
      options: [
        { option_id: "R1", name: "Strongly agree", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Agree", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Neutral", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Disagree", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question23.png",
    },
    {
      question_id: "Q24",
      question_desc: "Which area interests you most in functional medicine?",
      options: [
        { option_id: "R1", name: "Gut health", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Hormone balance", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "Immunity", count: 0, color: "#FF6384" },
        { option_id: "R4", name: "Chronic disease prevention", count: 0, color: "#FFCD56" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question24.png",
    },
    {
      question_id: "Q25",
      question_desc:
        "Would you like to attend a session on holistic health (nutrition, psychology, lifestyle, functional medicine)?",
      options: [
        { option_id: "R1", name: "Yes", count: 0, color: "#4BC0C0" },
        { option_id: "R2", name: "Maybe", count: 0, color: "#36A2EB" },
        { option_id: "R3", name: "No", count: 0, color: "#FF6384" },
      ],
      flag: "inactive",
      image_path: "/uploads/Question25.png",
    },
  ]);

  console.log("✅ Questions Seeded Successfully!");
  process.exit();
};

seed();
