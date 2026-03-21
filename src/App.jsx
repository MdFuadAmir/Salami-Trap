import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
// import background from "../src/assets/background.jpg";

import gif1 from "../src/assets/5.gif";
import gif2 from "../src/assets/Thinking.gif";
import gif3 from "../src/assets/3.gif";
import gif4 from "../src/assets/working.gif";
import gif5 from "../src/assets/6.gif";
import gif6 from "../src/assets/love.gif";
const FunnyProposalPro = () => {
  const [step, setStep] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0, moved: false });

  const questions = [
    {
      text: "ঈদের দিন তুই আগে সালামি খুঁজিস, না আগে খাওয়ার খুঁজিস? 😏",
      yes: "সালামি 😈",
      no: "খাওয়া 🍗",
      gif: gif1,
    },
    {
      text: "কেউ যদি সালামি দিতে ভুলে যায়… তুই কি remind করিস? 😂",
      yes: "হুম 😏",
      no: "না 😇",
      gif: gif2,
    },
    {
      text: "তুই কি আগে থেকেই plan করে রাখিস কার কাছে কত পাবে? 🤔",
      yes: "হুম 😎",
      no: "না 😇",
      gif: gif3,
    },
    {
      text: "একই বাসায় ২ বার গেলে আবার সালামি নেওয়ার চেষ্টা করিস? 😈",
      yes: "কখনো কখনো 😏",
      no: "না 😇",
      gif: gif4,
    },
    {
      text: "তুই কি ছোটদের থেকেও সালামি নেওয়ার চিন্তা করিস? 😂",
      yes: "হুম 😈",
      no: "না 😇",
      gif: gif5,
    },
    {
      text: "সত্যি বল… সালামির জন্য extra sweet behave করিস? 😏",
      yes: "হ্যাঁ 😳",
      no: "না 😇",
      gif: gif6,
    },
  ];
  // 🔥 SAFE MOVE (NO overlap)
  const moveNo = () => {
    setTimeout(() => {
      const padding = 100;
      let x, y;

      do {
        x = Math.random() * (window.innerWidth - padding);
        y = Math.random() * (window.innerHeight - padding);
      } while (
        // ❌ center safe zone (buttons area)
        x > window.innerWidth / 2 - 120 &&
        x < window.innerWidth / 2 + 120 &&
        y > window.innerHeight / 2 - 120 &&
        y < window.innerHeight / 2 + 120
      );

      setPos({ x, y, moved: true });

      new Audio(
        "https://www.myinstants.com/media/sounds/cartoon-jump.mp3",
      ).play();
    }, 150);
  };

  const handleYes = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
      setPos({ x: 0, y: 0, moved: false }); // reset
    } else {
      celebrate();
      setStep(step + 1);
    }
  };

  const celebrate = () => {
    confetti({
      particleCount: 200,
      spread: 120,
    });
  };

  const handleShare = () => {
    const text = "সব plan ধরা পড়ে গেছে!";

    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        text + " " + window.location.href,
      )}`,
    );
  };

  return (
    // <div
    //   className="relative w-full h-screen flex items-center justify-center text-white bg-cover bg-center overflow-hidden bg-linear-to-br from-gray-900 via-gray-800 to-gray-700"
    //   // style={{ backgroundImage: `url(${background})` }}
    // >

    <div className="relative w-full h-screen flex items-center justify-center text-white overflow-hidden bg-linear-to-br from-purple-900 via-pink-800 to-red-700 animate-gradient">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* QUESTION */}
      {step < questions.length && (
        <motion.div
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center z-10 px-4"
        >
          <motion.img
            key={questions[step].gif}
            src={questions[step].gif}
            alt="gif"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-44 h-44 mx-auto mb-4 rounded-xl shadow-lg"
          />
          <h1 className="text-xl md:text-2xl font-bold mb-8 text-white bg-black/60 p-6 rounded-2xl">
            {questions[step].text}
          </h1>

          <div className="flex justify-center gap-4 relative">
            {/* YES */}
            <button
              onClick={handleYes}
              className="bg-green-500 px-6 py-3 rounded-full shadow-lg"
            >
              {questions[step].yes}
            </button>

            {/* NO */}
            <motion.button
              onMouseEnter={moveNo}
              onTouchStart={moveNo}
              onClick={moveNo}
              className="bg-red-500 px-6 py-3 rounded-full shadow-lg z-50"
              style={
                pos.moved
                  ? {
                      position: "fixed",
                      top: pos.y,
                      left: pos.x,
                    }
                  : {}
              }
            >
              {questions[step].no}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* FINAL */}
      {step >= questions.length && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center z-10"
        >
          <h1 className="text-3xl text-white mb-6 animate-bounce">
            তুমি একজন “Professional Salami Hunter 😈{" "}
          </h1>

          <button
            onClick={handleShare}
            className="bg-green-600 px-8 py-3 rounded-full shadow-lg"
          >
            📤 Share on WhatsApp
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default FunnyProposalPro;
