import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface MockEntry {
  id: string;
  date: string;
  name: string;
  marks: number;
  rank: number;
  wrongQs: number;
  weakTopics: string;
  actionPlan: string;
}

interface MistakeEntry {
  id: string;
  subject: string;
  topic: string;
  mistake: string;
  correctConcept: string;
}

interface RevisionState {
  rev1: boolean;
  rev2: boolean;
  rev3: boolean;
  lastRevisedDate?: string;
  nextRevisionDate?: string;
  notes?: string;
}

interface StoreContextType {
  completedTopics: Record<string, boolean>;
  toggleTopic: (topicId: string) => void;
  
  revisions: Record<string, RevisionState>;
  toggleRevision: (topicId: string, revNum: 1 | 2 | 3) => void;
  resetRevision: (topicId: string) => void;
  updateRevisionNotes: (topicId: string, notes: string) => void;

  formulaRevisions: Record<string, boolean>;
  toggleFormulaRevision: (topicId: string) => void;

  formulaTopicNotes: Record<string, string>;
  updateFormulaTopicNote: (topicId: string, note: string) => void;

  mocks: MockEntry[];
  addMock: (mock: MockEntry) => void;
  deleteMock: (id: string) => void;

  mistakes: MistakeEntry[];
  addMistake: (mistake: MistakeEntry) => void;
  deleteMistake: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [completedTopics, setCompletedTopics] = useLocalStorage<Record<string, boolean>>("gate-completed-topics", {});
  const [revisions, setRevisions] = useLocalStorage<Record<string, RevisionState>>("gate-revisions", {});
  const [formulaRevisions, setFormulaRevisions] = useLocalStorage<Record<string, boolean>>("gate-formula-revisions", {});
  const [formulaTopicNotes, setFormulaTopicNotes] = useLocalStorage<Record<string, string>>("gate-formula-notes", {});
  const [mocks, setMocks] = useLocalStorage<MockEntry[]>("gate-mocks", []);
  const [mistakes, setMistakes] = useLocalStorage<MistakeEntry[]>("gate-mistakes", []);

  const toggleTopic = (topicId: string) => {
    setCompletedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const toggleRevision = (topicId: string, revNum: 1 | 2 | 3) => {
    setRevisions((prev) => {
      const current = prev[topicId] || { rev1: false, rev2: false, rev3: false };
      const isNowCompleted = !current[`rev${revNum}`];
      
      let nextDate = current.nextRevisionDate;
      const today = new Date();
      
      if (isNowCompleted) {
        const next = new Date();
        if (revNum === 1) next.setDate(today.getDate() + 1);
        else if (revNum === 2) next.setDate(today.getDate() + 7);
        else if (revNum === 3) next.setDate(today.getDate() + 30);
        nextDate = next.toISOString();
      }

      return {
        ...prev,
        [topicId]: { 
          ...current, 
          [`rev${revNum}`]: isNowCompleted,
          lastRevisedDate: today.toISOString(),
          nextRevisionDate: nextDate
        }
      };
    });
  };

  const resetRevision = (topicId: string) => {
    setRevisions((prev) => {
      const newRevs = { ...prev };
      delete newRevs[topicId];
      return newRevs;
    });
  };

  const updateRevisionNotes = (topicId: string, notes: string) => {
    setRevisions((prev) => ({
      ...prev,
      [topicId]: { ...(prev[topicId] || { rev1: false, rev2: false, rev3: false }), notes }
    }));
  };

  const toggleFormulaRevision = (topicId: string) => {
    setFormulaRevisions((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const updateFormulaTopicNote = (topicId: string, note: string) => {
    setFormulaTopicNotes((prev) => ({ ...prev, [topicId]: note }));
  };

  const addMock = (mock: MockEntry) => setMocks((prev) => [mock, ...prev]);
  const deleteMock = (id: string) => setMocks((prev) => prev.filter(m => m.id !== id));

  const addMistake = (mistake: MistakeEntry) => setMistakes((prev) => [mistake, ...prev]);
  const deleteMistake = (id: string) => setMistakes((prev) => prev.filter(m => m.id !== id));

  return (
    <StoreContext.Provider value={{
      completedTopics, toggleTopic,
      revisions, toggleRevision, resetRevision, updateRevisionNotes,
      formulaRevisions, toggleFormulaRevision,
      formulaTopicNotes, updateFormulaTopicNote,
      mocks, addMock, deleteMock,
      mistakes, addMistake, deleteMistake
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};
