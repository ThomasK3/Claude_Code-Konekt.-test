import { useState } from 'react';
import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { useStore } from '../../store/useStore';
import { sessions } from '../../data/mockData';
import {
  Clock,
  MapPin,
  Users,
  ChevronUp,
  ChevronDown,
  MessageCircle,
  Send,
  X,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Program() {
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [newQuestion, setNewQuestion] = useState('');
  const questions = useStore((s) => s.questions);
  const addQuestion = useStore((s) => s.addQuestion);
  const upvoteQuestion = useStore((s) => s.upvoteQuestion);
  const downvoteQuestion = useStore((s) => s.downvoteQuestion);

  const trackColors: Record<string, string> = {
    Keynote: 'coral',
    Engineering: 'blue',
    Infrastructure: 'purple',
    Design: 'orange',
    'AI/ML': 'green',
    Workshop: 'gold',
    Break: 'gray',
  };

  const sessionQuestions = selectedSession
    ? questions
        .filter((q) => q.sessionId === selectedSession)
        .sort((a, b) => b.upvotes - a.upvotes)
    : [];

  const handleSubmitQuestion = () => {
    if (!newQuestion.trim() || !selectedSession) return;
    addQuestion(selectedSession, newQuestion.trim());
    setNewQuestion('');
  };

  return (
    <PageTransition>
      <div className="space-y-3 pt-2">
        <h2 className="text-xl font-bold text-deep-blue">Program</h2>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-coral via-orange to-transparent" />

          {sessions.map((session, i) => {
            const isBreak = session.track === 'Break';

            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="relative pl-12 pb-4"
              >
                {/* Timeline dot */}
                <div className={`absolute left-3.5 top-3 w-3 h-3 rounded-full border-2 border-white ${
                  isBreak ? 'bg-gray-300' : 'gradient-coral shadow-coral-glow'
                }`} />

                {/* Time label */}
                <span className="absolute left-0 top-2.5 text-[10px] font-bold text-gray-400 -translate-x-full pr-6 hidden">
                  {session.startTime}
                </span>

                <motion.div
                  whileTap={!isBreak ? { scale: 0.98 } : undefined}
                  onClick={() => !isBreak && setSelectedSession(session.id)}
                >
                  <GlassCard
                    variant="heavy"
                    padding="p-4"
                    hover={!isBreak}
                    className={`cursor-pointer ${isBreak ? 'opacity-60' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={trackColors[session.track] as any} size="sm">
                            {session.track}
                          </Badge>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock size={10} />
                            {session.startTime} - {session.endTime}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-deep-blue leading-snug">
                          {session.title}
                        </h3>
                        {session.speaker && (
                          <p className="text-xs text-gray-500 mt-1">
                            {session.speaker} &middot; {session.speakerTitle}
                          </p>
                        )}
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <MapPin size={10} />
                            {session.room}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users size={10} />
                            {session.attendeeCount}/{session.maxCapacity}
                          </span>
                          {!isBreak && (
                            <span className="flex items-center gap-1 text-coral">
                              <MessageCircle size={10} />
                              {questions.filter((q) => q.sessionId === session.id).length} Q&A
                            </span>
                          )}
                        </div>
                      </div>
                      {session.speakerAvatar && (
                        <Avatar src={session.speakerAvatar} alt={session.speaker} size="lg" />
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Q&A Drawer */}
        <AnimatePresence>
          {selectedSession && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/30 z-50"
                onClick={() => setSelectedSession(null)}
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed bottom-0 left-0 right-0 z-50 max-w-md mx-auto bg-white rounded-t-3xl shadow-float max-h-[75vh] flex flex-col"
              >
                {/* Drawer Handle */}
                <div className="flex justify-center pt-3">
                  <div className="w-10 h-1 rounded-full bg-gray-200" />
                </div>

                {/* Header */}
                <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-deep-blue">Live Q&A</h3>
                    <p className="text-xs text-gray-400">
                      {sessions.find((s) => s.id === selectedSession)?.title}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedSession(null)}
                    className="p-2 rounded-xl hover:bg-black/5"
                  >
                    <X size={18} className="text-gray-400" />
                  </button>
                </div>

                {/* Questions List */}
                <div className="flex-1 overflow-y-auto px-5 py-3 space-y-3">
                  {sessionQuestions.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageCircle size={32} className="text-gray-200 mx-auto mb-2" />
                      <p className="text-sm text-gray-400">No questions yet. Be the first!</p>
                    </div>
                  ) : (
                    sessionQuestions.map((q) => (
                      <motion.div
                        key={q.id}
                        layout
                        className="flex gap-3 p-3 rounded-xl bg-surface hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex flex-col items-center gap-1">
                          <button
                            onClick={() => upvoteQuestion(q.id)}
                            className="p-1 rounded-lg hover:bg-coral/10 text-gray-400 hover:text-coral transition-colors"
                          >
                            <ChevronUp size={16} />
                          </button>
                          <span className="text-xs font-bold text-deep-blue">
                            {q.upvotes - q.downvotes}
                          </span>
                          <button
                            onClick={() => downvoteQuestion(q.id)}
                            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            <ChevronDown size={16} />
                          </button>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-deep-blue">{q.text}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Avatar src={q.userAvatar} alt={q.userName} size="xs" />
                            <span className="text-xs text-gray-400">{q.userName}</span>
                            {q.isAnswered && (
                              <Badge variant="green" size="sm">
                                <CheckCircle2 size={10} className="mr-0.5" />
                                Answered
                              </Badge>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>

                {/* Input */}
                <div className="px-5 py-3 border-t border-gray-100 pb-safe">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Ask a question..."
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSubmitQuestion()}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-gray-200/50 text-sm text-deep-blue placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coral/20"
                    />
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleSubmitQuestion}
                      icon={<Send size={14} />}
                    >
                      Send
                    </Button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
