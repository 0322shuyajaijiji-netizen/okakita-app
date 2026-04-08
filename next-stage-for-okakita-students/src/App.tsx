import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Home,
  Trophy,
  Info,
  Languages,
  Lightbulb,
  Bookmark,
  BookmarkCheck,
  Volume2,
  Sparkles,
  ArrowLeft
} from "lucide-react";
import { chapters } from "./data/chapters";
import { Chapter, Question } from "./types";

// Sound effect URL
const CORRECT_SOUND_URL = "https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3";

export default function App() {
  const [currentChapterId, setCurrentChapterId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem("grammar_bookmarks");
    return saved ? JSON.parse(saved) : [];
  });
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [showCorrectOverlay, setShowCorrectOverlay] = useState(false);

  // Persistence for bookmarks
  useEffect(() => {
    localStorage.setItem("grammar_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const currentChapter = useMemo(() => 
    chapters.find(c => c.id === currentChapterId), 
    [currentChapterId]
  );

  const bookmarkedQuestions = useMemo(() => {
    const allQuestions = chapters.flatMap(c => c.questions);
    return allQuestions.filter(q => bookmarks.includes(q.id));
  }, [bookmarks]);

  const questionsToDisplay = useMemo(() => {
    if (showBookmarksOnly) return bookmarkedQuestions;
    return currentChapter?.questions || [];
  }, [showBookmarksOnly, bookmarkedQuestions, currentChapter]);

  const currentQuestion = questionsToDisplay[currentQuestionIndex];

  const handleChapterSelect = (id: string) => {
    setCurrentChapterId(id);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowBookmarksOnly(false);
  };

  const handleReviewBookmarks = () => {
    if (bookmarkedQuestions.length === 0) return;
    setCurrentChapterId("bookmarks");
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowBookmarksOnly(true);
  };

  const playCorrectSound = useCallback(() => {
    const audio = new Audio(CORRECT_SOUND_URL);
    audio.volume = 0.4;
    audio.play().catch(e => console.log("Audio play failed:", e));
  }, []);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }, []);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === currentQuestion?.correct) {
      setScore(prev => prev + 1);
      setShowCorrectOverlay(true);
      playCorrectSound();
      setTimeout(() => setShowCorrectOverlay(false), 1000);
      
      // Auto-speak correct sentence
      const correctSentence = currentQuestion.question.replace("(　　　)", currentQuestion.options[currentQuestion.correct]);
      speak(correctSentence);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questionsToDisplay.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const resetQuiz = () => {
    setCurrentChapterId(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowBookmarksOnly(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Correct Overlay */}
      <AnimatePresence>
        {showCorrectOverlay && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="w-64 h-64 border-[16px] border-emerald-500 rounded-full flex items-center justify-center bg-emerald-50/20 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Sparkles className="text-emerald-500 w-24 h-24 drop-shadow-lg" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="glass sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={resetQuiz}
          >
            <div className="accent-gradient p-2.5 rounded-xl text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-500">
              <BookOpen size={22} />
            </div>
            <div>
              <h1 className="font-display font-black text-2xl tracking-tight leading-none text-slate-900">NEXT STAGE</h1>
              <p className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase mt-1">for okakita students</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {!currentChapterId && bookmarkedQuestions.length > 0 && (
              <button 
                onClick={handleReviewBookmarks}
                className="flex items-center gap-2 px-5 py-2 bg-amber-50 text-amber-700 rounded-full text-xs font-bold hover:bg-amber-100 transition-all border border-amber-200"
              >
                <BookmarkCheck size={14} />
                復習 ({bookmarkedQuestions.length})
              </button>
            )}
            {currentChapterId && !showResult && (
              <div className="bg-slate-100 px-4 py-1.5 rounded-full text-xs font-bold text-slate-500 border border-slate-200 tracking-widest uppercase">
                {currentQuestionIndex + 1} <span className="text-slate-300 mx-1">/</span> {questionsToDisplay.length}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {!currentChapterId ? (
            <motion.div
              key="chapter-list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-5xl sm:text-6xl font-display font-black text-slate-900 tracking-tight leading-tight">
                  Select your <span className="text-gradient">Chapter</span>
                </h2>
                <p className="text-slate-500 text-lg max-w-xl leading-relaxed font-medium">
                  基礎から応用まで、文法項目ごとにクイズに挑戦しましょう。
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => handleChapterSelect(chapter.id)}
                    className="group relative flex flex-col p-8 bg-white rounded-[2.5rem] border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-indigo-400 hover:shadow-[0_20px_40px_rgba(79,70,229,0.08)] transition-all duration-500 text-left overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
                      <BookOpen size={100} />
                    </div>
                    <div className="relative z-10 space-y-6">
                      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-50 transition-colors duration-500">
                        <ChevronRight className="text-slate-400 group-hover:text-indigo-600 transition-all" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-2xl text-slate-800 group-hover:text-indigo-600 transition-colors duration-500">
                          {chapter.title}
                        </h3>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                          {chapter.questions.length} Modules
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : showResult ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-2xl shadow-slate-200/50"
            >
              <div className="accent-gradient p-20 text-center text-white space-y-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent)]" />
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="inline-flex p-8 bg-white/20 rounded-[2.5rem] backdrop-blur-md mb-2 border border-white/20"
                >
                  <Trophy size={72} className="text-white drop-shadow-lg" />
                </motion.div>
                <div className="space-y-3 relative z-10">
                  <h2 className="text-5xl font-display font-black tracking-tight">Well Done!</h2>
                  <p className="text-indigo-100 font-bold opacity-80 text-sm uppercase tracking-widest">
                    {showBookmarksOnly ? "ブックマーク復習" : currentChapter?.title}
                  </p>
                </div>
              </div>
              
              <div className="p-16 text-center space-y-12">
                <div className="space-y-3">
                  <div className="text-8xl font-display font-black text-slate-900 tracking-tighter">
                    {Math.round((score / questionsToDisplay.length) * 100)}<span className="text-3xl text-indigo-600 ml-1">%</span>
                  </div>
                  <p className="text-slate-400 font-bold uppercase tracking-[0.4em] text-[10px]">
                    Final Score: {score} / {questionsToDisplay.length}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                  <button
                    onClick={() => handleChapterSelect(currentChapterId!)}
                    className="neo-button flex items-center justify-center gap-3 px-12 py-5 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
                  >
                    <RotateCcw size={20} />
                    もう一度挑戦
                  </button>
                  <button
                    onClick={resetQuiz}
                    className="neo-button flex items-center justify-center gap-3 px-12 py-5 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    <Home size={20} />
                    ホームへ
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-10"
            >
              {/* Progress & Navigation */}
              <div className="flex items-center justify-between gap-6">
                <button 
                  onClick={resetQuiz}
                  className="p-3 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900"
                >
                  <ArrowLeft size={24} />
                </button>
                <div className="flex-1 bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <motion.div 
                    className="accent-gradient h-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex + 1) / questionsToDisplay.length) * 100}%` }}
                    transition={{ type: "spring", stiffness: 40, damping: 12 }}
                  />
                </div>
                <button 
                  onClick={() => toggleBookmark(currentQuestion.id)}
                  className={`p-3 rounded-full transition-all duration-500 ${
                    bookmarks.includes(currentQuestion.id) 
                      ? "bg-amber-100 text-amber-600 shadow-lg shadow-amber-100" 
                      : "bg-slate-100 text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Bookmark size={24} fill={bookmarks.includes(currentQuestion.id) ? "currentColor" : "none"} />
                </button>
              </div>

              {/* Question Card */}
              <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-2xl shadow-slate-200/50">
                <div className="p-12 space-y-12">
                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <span className="px-5 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-[10px] font-bold uppercase tracking-widest border border-indigo-100">
                        Module {currentQuestionIndex + 1}
                      </span>
                      {isAnswered && (
                        <button 
                          onClick={() => {
                            const correctSentence = currentQuestion.question.replace("(　　　)", currentQuestion.options[currentQuestion.correct]);
                            speak(correctSentence);
                          }}
                          className="p-3 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
                          title="読み上げ"
                        >
                          <Volume2 size={22} />
                        </button>
                      )}
                    </div>
                    <h3 className="text-4xl font-display font-bold leading-tight text-slate-900">
                      {currentQuestion?.question}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {currentQuestion?.options.map((option, idx) => {
                      const isCorrect = idx === currentQuestion.correct;
                      const isSelected = idx === selectedOption;
                      
                      let buttonClass = "group flex items-center justify-between p-7 rounded-[2rem] border-2 text-left transition-all duration-500 font-bold text-xl ";
                      
                      if (!isAnswered) {
                        buttonClass += "border-slate-100 hover:border-indigo-300 hover:bg-indigo-50/30 bg-slate-50/50 active:scale-[0.98]";
                      } else {
                        if (isCorrect) {
                          buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-lg shadow-emerald-100";
                        } else if (isSelected) {
                          buttonClass += "border-rose-500 bg-rose-50 text-rose-900 shadow-lg shadow-rose-100";
                        } else {
                          buttonClass += "border-slate-100 opacity-30 bg-slate-50 grayscale";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleAnswer(idx)}
                          disabled={isAnswered}
                          className={buttonClass}
                        >
                          <span className={!isAnswered ? "group-hover:translate-x-2 transition-transform duration-500" : ""}>{option}</span>
                          {isAnswered && isCorrect && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                              <CheckCircle2 className="text-emerald-500 shrink-0" size={32} />
                            </motion.div>
                          )}
                          {isAnswered && isSelected && !isCorrect && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                              <XCircle className="text-rose-500 shrink-0" size={32} />
                            </motion.div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Feedback Area */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="border-t border-slate-100 bg-slate-50/30 p-12 space-y-10"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 text-indigo-600 font-bold text-[10px] uppercase tracking-widest">
                            <Languages size={18} />
                            日本語訳
                          </div>
                          <p className="text-slate-700 text-lg leading-relaxed font-medium italic">
                            「{currentQuestion?.translation}」
                          </p>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 text-indigo-600 font-bold text-[10px] uppercase tracking-widest">
                            <Info size={18} />
                            解説
                          </div>
                          <p className="text-slate-600 text-base leading-relaxed font-medium">
                            {currentQuestion?.explanation}
                          </p>
                        </div>
                      </div>

                      <div className="bg-amber-50 border border-amber-100 p-8 rounded-[2rem] flex gap-5">
                        <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center shrink-0">
                          <Lightbulb className="text-amber-600" size={24} />
                        </div>
                        <div className="space-y-2">
                          <span className="text-[9px] font-bold text-amber-700 uppercase tracking-[0.4em]">One Point Advice</span>
                          <p className="text-amber-900 text-lg leading-relaxed font-bold">
                            {currentQuestion?.onePoint}
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end pt-6">
                        <button
                          onClick={handleNext}
                          className="neo-button flex items-center gap-4 px-12 py-5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200"
                        >
                          {currentQuestionIndex < questionsToDisplay.length - 1 ? "次の問題へ" : "結果を見る"}
                          <ChevronRight size={22} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-20 text-center space-y-6">
        <div className="flex items-center justify-center gap-4 text-slate-200">
          <div className="h-px w-12 bg-slate-200" />
          <Sparkles size={20} />
          <div className="h-px w-12 bg-slate-200" />
        </div>
        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.5em]">
          NEXT STAGE for okakita students
        </p>
      </footer>
    </div>
  );
}
