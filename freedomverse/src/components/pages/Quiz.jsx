import { useState } from "react";
import SectionTitle from "../ui/SectionTitle";

const questions = [

  {
    "question": "The Jallianwala Bagh massacre took place in which year?",
    "options": ["1915", "1919", "1921", "1928"],
    "answer": "1919",
    "explanation": "The massacre occurred on 13 April 1919 in Amritsar when Acting Brigadier-General Reginald Dyer ordered British troops to fire into a crowd of unarmed Indian civilians."
  },
  {
    "question": "Who was the founder of the Indian National Army (Azad Hind Fauj)?",
    "options": ["Subhas Chandra Bose", "Rash Behari Bose", "Mohan Singh", "Lala Lajpat Rai"],
    "answer": "Mohan Singh",
    "explanation": "Captain Mohan Singh founded the Azad Hind Fauj in 1942 with Japanese help; Subhas Chandra Bose later reorganized and led it from 1943."
  },
  {
    "question": "The Non-Cooperation Movement was called off following which incident?",
    "options": ["Kakori Train Robbery", "Chauri Chaura Incident", "Jallianwala Bagh Massacre", "Raid on Chittagong Armoury"],
    "answer": "Chauri Chaura Incident",
    "explanation": "Mahatma Gandhi halted the movement in February 1922 after a violent incident at Chauri Chaura resulted in the deaths of police officers."
  },
  {
    "question": "Who gave the famous slogan 'Swaraj is my birthright, and I shall have it'?",
    "options": ["Bal Gangadhar Tilak", "Bipin Chandra Pal", "Gopal Krishna Gokhale", "Lala Lajpat Rai"],
    "answer": "Bal Gangadhar Tilak",
    "explanation": "Bal Gangadhar Tilak raised this call during the Indian Home Rule Movement to assert the fundamental right to self-rule."
  },
  {
    "question": "In which year did the Partition of Bengal take place under Lord Curzon?",
    "options": ["1901", "1905", "1911", "1916"],
    "answer": "1905",
    "explanation": "Lord Curzon announced the partition of Bengal in 1905, triggering widespread opposition and the Swadeshi Movement before it was revoked in 1911."
  },
  {
    "question": "Who was the Viceroy of India when the Quit India Movement was launched in 1942?",
    "options": ["Lord Irwin", "Lord Willingdon", "Lord Linlithgow", "Lord Mountbatten"],
    "answer": "Lord Linlithgow",
    "explanation": "Lord Linlithgow served as the Viceroy of India from 1936 to 1943 during the outbreak of World War II and the Quit India Movement."
  },
  {
    "question": "The Indian National Congress passed the 'Purna Swaraj' (Complete Independence) resolution in which session?",
    "options": ["1920 Nagpur Session", "1929 Lahore Session", "1931 Karachi Session", "1936 Lucknow Session"],
    "answer": "1929 Lahore Session",
    "explanation": "Presided over by Jawaharlal Nehru, the 1929 Lahore Session declared Purna Swaraj as the Congress's ultimate goal."
  },
  {
    "question": "Who established the Servants of India Society in 1905?",
    "options": ["Gopal Krishna Gokhale", "Dadabhai Naoroji", "Annie Besant", "Mahadev Govind Ranade"],
    "answer": "Gopal Krishna Gokhale",
    "explanation": "Gokhale formed the society to unite and train Indians to work for the social and educational elevation of the country."
  },
  {
    "question": "The Rowlatt Act was officially passed in which year?",
    "options": ["1917", "1919", "1922", "1925"],
    "answer": "1919",
    "explanation": "The Anarchical and Revolutionary Crimes Act of 1919 (Rowlatt Act) allowed detention of political prisoners without trial, sparking nationwide protests."
  },
  {
    "question": "Who was chosen as the first individual Satyagrahi by Mahatma Gandhi in 1940?",
    "options": ["Jawaharlal Nehru", "Sardar Patel", "Acharya Vinoba Bhave", "Sarojini Naidu"],
    "answer": "Acharya Vinoba Bhave",
    "explanation": "Vinoba Bhave was selected as the first Individual Satyagrahi in October 1940, followed by Jawaharlal Nehru as the second."
  }

];

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const q = questions[index];

  function choose(option) {
    if (selected) return;
    setSelected(option);
    if (option === q.answer) setScore((s) => s + 1);
  }

  function next() {
    setSelected(null);
    setIndex((i) => i + 1);
  }

  if (index >= questions.length) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-28 text-center">
        <div className="text-xs uppercase tracking-[.3em] text-saffron">Quiz complete</div>
        <h1 className="mt-4 text-6xl">Your score: {score}/{questions.length}</h1>
        <button onClick={() => { setIndex(0); setScore(0); }} className="mt-8 rounded-full bg-saffron px-6 py-3 font-semibold text-ink">
          Try again
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <SectionTitle eyebrow={`Question ${index + 1} of ${questions.length}`} title="Test your knowledge." />
      <div className="rounded-3xl border border-white/10 bg-white/[.03] p-7 md:p-10">
        <h2 className="text-3xl">{q.question}</h2>
        <div className="mt-8 grid gap-3">
          {q.options.map((option) => {
            const correct = selected && option === q.answer;
            const wrong = selected === option && option !== q.answer;
            return (
              <button
                key={option}
                onClick={() => choose(option)}
                className={`rounded-2xl border p-4 text-left transition ${
                  correct ? "border-green-500/60 bg-green-500/10" :
                  wrong ? "border-red-500/60 bg-red-500/10" :
                  "border-white/10 bg-white/[.02] hover:bg-white/[.06]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {selected && (
          <div className="mt-8 rounded-2xl bg-paper p-5 text-ink">
            <div className="font-semibold">{selected === q.answer ? "Correct." : `Correct answer: ${q.answer}`}</div>
            <p className="mt-2 text-sm leading-6 text-black/60">{q.explanation}</p>
            <button onClick={next} className="mt-5 rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper">
              {index === questions.length - 1 ? "Finish" : "Next"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}