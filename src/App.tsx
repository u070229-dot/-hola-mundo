import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Languages, Info, MapPin, Calculator, X, ChevronRight } from "lucide-react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

type Language = "es" | "en" | "fr" | "jp" | "de";

const translations: Record<Language, { title: string[]; label: string; index: string }> = {
  es: { title: ["Hola", "Mundo"], label: "Español", index: "001" },
  en: { title: ["Hello", "World"], label: "English", index: "002" },
  fr: { title: ["Bonjour", "Monde"], label: "Français", index: "003" },
  jp: { title: ["こんにちは", "世界"], label: "日本語", index: "004" },
  de: { title: ["Hallo", "Welt"], label: "Deutsch", index: "005" },
};

export default function App() {
  const [lang, setLang] = useState<Language>("es");
  const [showCalc, setShowCalc] = useState(false);
  const [calcValue, setCalcValue] = useState("0");
  const [formula, setFormula] = useState("");

  const handleCalcInput = (input: string) => {
    if (input === "C") {
      setCalcValue("0");
      setFormula("");
      return;
    }

    if (input === "=") {
      try {
        // Simple eval-like logic but restricted to basic math
        // Clean formula to only allow numbers and basic operators
        const cleanFormula = (formula + calcValue).replace(/\s/g, "");
        if (!/^[\d+\-*/.]+$/.test(cleanFormula)) {
          console.warn("Invalid formula detected:", cleanFormula);
          return;
        }
        // eslint-disable-next-line no-eval
        const result = eval(cleanFormula);
        setCalcValue(String(result));
        setFormula("");
      } catch (error) {
        console.error("Math error:", error);
        setCalcValue("Error");
      }
      return;
    }

    if (["+", "-", "*", "/"].includes(input)) {
      setFormula(prev => prev + calcValue + " " + input + " ");
      setCalcValue("0");
      return;
    }

    setCalcValue(prev => (prev === "0" ? input : prev + input));
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans select-none overflow-hidden relative flex flex-col items-center justify-center">
      {/* Decorative center divider */}
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/5 -translate-x-1/2 pointer-events-none z-0" />

      {/* Meta Top info */}
      <div className="absolute top-10 left-10 right-10 flex justify-between text-[10px] md:text-xs font-semibold tracking-[0.3em] uppercase text-white/60 z-20">
        <motion.span key={`idx-${lang}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Index / {translations[lang].index}
        </motion.span>
        <span className="hidden sm:inline">Global Communication Protocol</span>
        <span>EST. 2024</span>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center px-4">
        <AnimatePresence mode="wait">
          <motion.div 
            key={lang}
            className="skew-x-[-5deg] text-center"
          >
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[100px] sm:text-[150px] md:text-[200px] leading-[0.8] font-[900] uppercase tracking-[-0.06em] m-0 p-0"
              id="main-title-top"
            >
              {translations[lang].title[0]}
            </motion.h1>
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="block mt-[-5px] md:mt-[-10px] text-[100px] sm:text-[150px] md:text-[200px] leading-[0.8] font-[900] uppercase tracking-[-0.06em] text-transparent stroke-white"
              style={{ WebkitTextStroke: "2px white" }}
              id="main-title-bottom"
            >
              {translations[lang].title[1]}
            </motion.span>
          </motion.div>
        </AnimatePresence>

        {/* Language Switcher Container */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {(Object.keys(translations) as Language[]).map((key) => (
            <button
              key={key}
              onClick={() => setLang(key)}
              id={`lang-btn-${key}`}
              className={`
                px-3 py-1 text-[10px] uppercase tracking-widest font-bold transition-all
                ${lang === key 
                  ? "bg-white text-black scale-110" 
                  : "text-white/40 hover:text-white border border-white/20 hover:border-white/40"
                }
              `}
            >
              {translations[key].label}
            </button>
          ))}
        </div>

        {/* Calculator Trigger */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCalc(true)}
          className="mt-8 flex items-center gap-3 px-6 py-3 border border-white/20 hover:bg-white hover:text-black transition-all group"
          id="open-calculator"
        >
          <Calculator size={18} className="group-hover:rotate-12 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Ejecutar Calculadora</span>
          <ChevronRight size={14} className="opacity-40" />
        </motion.button>
      </div>

      {/* Calculator Modal Overlay */}
      <AnimatePresence>
        {showCalc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-black border border-white/30 w-full max-w-[320px] p-6 relative"
            >
              <button 
                onClick={() => setShowCalc(false)}
                className="absolute -top-12 right-0 text-white/50 hover:text-white transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest"
              >
                Cerrar [ESC] <X size={16} />
              </button>

              <div className="mb-6">
                <div className="text-[10px] uppercase tracking-widest text-white/40 mb-1 h-4 overflow-hidden">
                  {formula}
                </div>
                <div className="text-4xl font-black tracking-tighter text-right overflow-hidden">
                  {calcValue}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {["7", "8", "9", "/"].map(btn => (
                  <CalcButton key={btn} val={btn} onClick={handleCalcInput} />
                ))}
                {["4", "5", "6", "*"].map(btn => (
                  <CalcButton key={btn} val={btn} onClick={handleCalcInput} />
                ))}
                {["1", "2", "3", "-"].map(btn => (
                  <CalcButton key={btn} val={btn} onClick={handleCalcInput} />
                ))}
                {["C", "0", "=", "+"].map(btn => (
                  <CalcButton key={btn} val={btn} onClick={handleCalcInput} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Info Section */}
      <div className="absolute bottom-10 left-10 right-10 grid grid-cols-2 border-t border-white/20 pt-5 z-20">
        <div className="text-[9px] md:text-[11px] leading-relaxed opacity-50 uppercase tracking-widest flex items-start gap-2">
          <Info size={14} className="mt-0.5" />
          <div>
            [Perspective]<br/>
            Typographic Exploration No. 01<br/>
            Editorial Layout Structure
          </div>
        </div>
        <div className="text-[9px] md:text-[11px] leading-relaxed opacity-50 uppercase tracking-widest text-right flex items-start justify-end gap-2">
          <div>
            [Coordinates]<br/>
            40.4168° N, 3.7038° W<br/>
            System.print("Success");
          </div>
          <MapPin size={14} className="mt-0.5" />
        </div>
      </div>

      {/* Language Trigger Icon */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-4 opacity-20 hover:opacity-100 transition-opacity pointer-events-none sm:pointer-events-auto">
        <Languages size={20} />
      </div>
    </div>
  );
}

function CalcButton({ val, onClick }: { val: string; onClick: (v: string) => void }) {
  const isOperator = ["+", "-", "*", "/", "="].includes(val);
  const isClear = val === "C";

  return (
    <button
      onClick={() => onClick(val)}
      className={`
        h-14 flex items-center justify-center font-bold transition-all
        ${isClear ? "text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white" : ""}
        ${isOperator ? "bg-white/10 hover:bg-white hover:text-black" : ""}
        ${!isOperator && !isClear ? "bg-white/5 hover:bg-white/20" : ""}
        border border-white/5
      `}
    >
      {val}
    </button>
  );
}
