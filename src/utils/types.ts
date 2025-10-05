export type QuestionBase = { id: string; prompt: string }
export type LikertQuestion = QuestionBase & { type: 'likert5' | 'likert7'; reverse?: boolean }
export type MCQuestion = QuestionBase & { type: 'mc'; options: string[]; correct: number; explanation?: string }
export type ABQuestion = QuestionBase & { type: 'ab'; a: string; b: string; dimension: 'EI'|'SN'|'TF'|'JP' }
export type Question = LikertQuestion | MCQuestion | ABQuestion
export type TestDefinition = {
  id: string; title: string; description: string; instructions: string; questions: Question[];
  score: (answers: Record<string, number>) => any; resultView: (result: any) => JSX.Element
}
