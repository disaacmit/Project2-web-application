export const SCENARIOS_DATA = [
  {
    id: 's1', title: 'The Detained Journalist',
    scenario: 'A journalist is arrested for writing a critical story about a government official. Police hold them for 5 days without charges. What constitutional rights are being violated?',
    options: [
      { id: 'a', text: 'The right to free speech and 48-hour detention rule are both violated', correct: true },
      { id: 'b', text: 'Only the free speech right is violated', correct: false },
      { id: 'c', text: 'Only the 48-hour rule is violated', correct: false },
      { id: 'd', text: 'No rights are violated', correct: false },
    ],
    explanation: 'Both Article 15 (freedom of expression) AND Article 21 (no detention beyond 48 hours) are violated.',
    articles: ['Article 15', 'Article 21'],
  },
  {
    id: 's2', title: 'The Religious Requirement',
    scenario: 'A county government requires all public school teachers to belong to a specific religion. A teacher of a different faith is fired. What does the Constitution say?',
    options: [
      { id: 'a', text: 'Legal — county governments can set their own rules', correct: false },
      { id: 'b', text: 'This violates freedom of religion and equality rights', correct: true },
      { id: 'c', text: 'Legal only if the religion is Christianity', correct: false },
      { id: 'd', text: 'Teachers forfeit religious rights as government employees', correct: false },
    ],
    explanation: 'Article 14 guarantees freedom of religion, and Article 11 ensures equality regardless of creed.',
    articles: ['Article 11', 'Article 14'],
  },
  {
    id: 's3', title: 'The Tribal Political Party',
    scenario: "Citizens from one ethnic group want to form a party specifically for their tribe. Should it be approved?",
    options: [
      { id: 'a', text: 'Yes, everyone has the right to form a party', correct: false },
      { id: 'b', text: 'Yes, but only if the tribe is a majority group', correct: false },
      { id: 'c', text: 'No, political parties based on ethnic identity are prohibited', correct: true },
      { id: 'd', text: 'Yes, but it cannot contest presidential elections', correct: false },
    ],
    explanation: 'Article 4 explicitly prohibits political parties formed on the basis of ethnic or sectarian interests.',
    articles: ['Article 4'],
  },
];