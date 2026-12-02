// Shared by the Ask bar (renderer) and Ask Staaash (main).

const QUESTION_START =
  /^(what|who|when|where|why|how|which|did|do|does|is|are|can|should|find me|show me|tell me|summari[sz]e)\b/

// A question routes to Claude; plain keystrokes just filter.
export function looksLikeQuestion(q) {
  const s = (q || '').trim().toLowerCase()
  return s.endsWith('?') || QUESTION_START.test(s)
}

// Words that carry no meaning in a search of Mike's saves.
const STOP = new Set(
  `a an and any are about all anything as at be been by can could did do does for from
  get got had has have how i i've i'd if in into is it its it's me my mine of on or our
  saved save saves saving should show some something stuff that the their them there these
  they thing things this those to us was we we've were what when where which who why will
  with would you your find tell give list summarize summarise please look looking related
  stuff kind sort type ones one`.split(/\s+/)
)

// The meaningful words in a question: "What did we save about hero design?"
// gives ["hero", "design"].
export function keywords(q) {
  return [...new Set((q || '').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) || [])]
    .map((w) => w.replace(/'s$/, ''))
    .filter((w) => w.length > 1 && !STOP.has(w))
}
