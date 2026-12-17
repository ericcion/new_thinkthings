/* The questions of the brief, in the order the form asks them. The questionnaire draws its labels and
   numbers from this list and the start page counts from it, so the two can never disagree.
   A question is required only if the shared brief script refuses to write the email without it. */
export interface Question {
  id: 'need' | 'organisation' | 'document' | 'aim' | 'pages' | 'when' | 'notes' | 'name';
  ask: string;
  required: boolean;
}

export const questions: Question[] = [
  { id: 'need', ask: 'What do you need?', required: false },
  { id: 'organisation', ask: 'Which organisation is it for?', required: true },
  { id: 'document', ask: 'Which document or project?', required: false },
  { id: 'aim', ask: 'What should it change?', required: false },
  { id: 'pages', ask: 'How many pages, roughly?', required: false },
  { id: 'when', ask: 'When should it be published?', required: false },
  { id: 'notes', ask: 'Anything we should know?', required: false },
  { id: 'name', ask: 'What is your name?', required: true },
];

export const question = (id: Question['id']) => {
  const at = questions.findIndex((q) => q.id === id);
  if (at < 0) throw new Error(`The brief has no question called "${id}".`);
  return { ...questions[at], n: at + 1 };
};

export const required = questions.filter((q) => q.required).length;
