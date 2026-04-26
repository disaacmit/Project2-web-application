export const CONSTITUTION_DATA = [
  {
    id: 'preamble', type: 'preamble', title: 'Preamble',
    content: `We, the People of Liberia, acknowledging our duty to ourselves, to posterity, and to the international community, mindful of our obligation to serve the purpose of the promotion of unity, liberty, peace, stability, equality, justice, and human rights, under the guidance of Almighty God, do ordain and establish this Constitution for the governance of the Republic of Liberia.`,
    summary: "The opening declaration that establishes the purpose of Liberia's constitution — to protect freedom, equality, justice, and human rights for all Liberians.",
  },
  {
    id: 'chapter1', type: 'chapter', title: 'Chapter 1: Structure of the State',
    articles: [
      {
        id: 'art1', number: 1, title: "Article 1 [People's Power & Democratic Government]",
        content: `All power is inherent in the people. All free governments are instituted by their authority and for their benefit and they have the right to alter and reform the same when their safety and happiness so require. In order to ensure democratic government which responds to the wishes of the governed, the people shall have the right at such period, and in such manner as provided for under this Constitution, to cause their public servants to leave office and to fill vacancies by regular elections and appointments.`,
        summary: 'All government power belongs to the people of Liberia. The government exists to serve the people, and citizens have the right to vote out their leaders and replace them through regular elections.',
        tags: ["people's power", 'democracy', 'elections', 'government'], chapter: 'Chapter 1',
      },
      {
        id: 'art2', number: 2, title: 'Article 2  [Supremacy of the Constitution]',
        content: `This Constitution is the supreme and fundamental law of Liberia and its provisions shall have binding force and effect on all authorities and persons throughout the Republic. Any laws, treaties, statutes, decrees, customs and regulations found to be inconsistent with it shall, to the extent of the inconsistency, be void and of no legal effect. The Republic shall not enter into any treaty or international agreement which does not conform to the provisions of this Constitution.`,
        summary: 'The Constitution is the highest law in Liberia. Any other law that contradicts it is automatically invalid. Even international agreements must follow the Constitution.',
        tags: ['supremacy', 'law', 'constitution'], chapter: 'Chapter 1',
      },
      {
        id: 'art3', number: 3, title: 'Article 3 [Separation of Powers]',
        content: `Liberia is a unitary sovereign state divided into counties. Its form of government is Republican with three separate coordinate branches: the Legislative, the Executive and the Judiciary. Consistent with the principles of separation of powers and checks and balances, no person holding office in one of these branches shall hold office in or exercise any of the powers assigned to either of the other two branches except as otherwise provided in this Constitution; and no political power shall be allowed to dominate the Government through any of the three branches.`,
        summary: 'Liberia has three branches of government — the Legislature (makes laws), the Executive (President), and the Judiciary (courts). Each branch is separate and no one person can control all three.',
        tags: ['separation of powers', 'government', 'sovereignty', 'checks and balances'], chapter: 'Chapter 1',
      },
      {
        id: 'art4', number: 4, title: 'Article 4 [Political Parties]',
        content: `Liberia is a multi-party democratic republic. Political parties may be established and operated freely, subject only to the requirements of this Constitution and such regulations as are necessary in a democratic society and prescribed by law. The formation of political parties based on religious, ethnic, sectional, or other sectarian interests is prohibited.`,
        summary: 'Liberia is a democracy where multiple political parties are allowed. However, parties cannot be formed based on religion, tribe, or regional identity.',
        tags: ['democracy', 'political parties', 'elections'], chapter: 'Chapter 1',
      },
      {
        id: 'art5', number: 5, title: 'Article 5 [National Territory]',
        content: `The national territory of Liberia consists of the territory formerly known as the Republic of Liberia together with such other territory as may be acquired by the Republic. Liberia shall not surrender or cede any part of its territory without the consent of the people expressed through their elected representatives in the Legislature or by referendum.`,
        summary: "Liberia's territory includes all its land and waters. The government cannot give away any part of Liberia's land without approval from the Legislature or a public vote.",
        tags: ['territory', 'sovereignty', 'national land'], chapter: 'Chapter 1',
      },
      {
        id: 'art6', number: 6, title: 'Article 6 [Education]',
        content: `The Republic shall maintain an adequate system of public education, including, but not limited to, free and compulsory primary education. Schools and educational institutions, both public and private, shall be open to all citizens and to persons of all nationalities residing in Liberia, without discrimination. The Legislature shall enact laws for the establishment of educational institutions and to maintain a system of public education.`,
        summary: 'The government must provide free and compulsory primary education. All schools must be open to every citizen without discrimination.',
        tags: ['education', 'schools', 'children', 'rights'], chapter: 'Chapter 1',
      },
      {
        id: 'art7', number: 7, title: 'Article 7 [Natural Resources]',
        content: `The Republic shall, consistent with the principles of individual freedom and social justice enshrined in this Constitution, manage the national economy and the natural resources of Liberia in such a manner as shall ensure the maximum feasible participation of Liberian citizens under conditions of equality as to advance the general welfare of the Liberian people and the economic development of Liberia.`,
        summary: "Liberia's natural resources belong to all Liberians. The government must manage them to benefit all citizens equally.",
        tags: ['natural resources', 'economy', 'development', 'welfare'], chapter: 'Chapter 1',
      },
    ],
  },
  {
    id: 'chapter2', type: 'chapter', title: 'Chapter 2: Fundamental Rights',
    articles: [
      {
        id: 'art11', number: 11, title: 'Article 11 [Equality and Rights]',
        content: `All persons are born equally free and independent and have certain natural, inherent and inalienable rights, among which are the right of enjoying and defending life and liberty, of pursuing and maintaining the security of the person and of acquiring, possessing and protecting property. All persons, irrespective of ethnic background, race, sex, creed, place of origin or political opinion, are entitled to the fundamental rights and freedoms of the individual.`,
        summary: 'Every person is born free and equal. All Liberians regardless of ethnicity, race, gender, or religion — have the same basic rights and freedoms.',
        tags: ['equality', 'rights', 'freedom', 'discrimination'], chapter: 'Chapter 2',
      },
      {
        id: 'art12', number: 12, title: 'Article 12  [Slavery and Forced Labor]',
        content: `No person shall be held in slavery or forced labor within the Republic, nor shall any citizen of Liberia be held in slavery or servitude in any country; and no person shall be made subject to forced labor, slavery, peonage, or any other form of involuntary servitude except as punishment for crime whereof the party shall have been duly convicted.`,
        summary: 'Slavery is completely banned in Liberia. No Liberian can be forced to work against their will.',
        tags: ['slavery', 'forced labor', 'human rights'], chapter: 'Chapter 2',
      },
      {
        id: 'art13', number: 13, title: 'Article 13 [Right to Privacy]',
        content: `No person shall be subjected to interference with his privacy of person, family, home or correspondence except by order of a court of competent jurisdiction upon a showing that there is probable cause to believe that evidence of a crime may thereby be obtained. All searches and arrests shall be made upon probable cause supported by oath or affirmation.`,
        summary: 'Every Liberian has the right to privacy. Police cannot search your home or arrest you without a proper court order.',
        tags: ['privacy', 'search', 'arrest', 'rights'], chapter: 'Chapter 2',
      },
      {
        id: 'art14', number: 14, title: 'Article 14 [Freedom of Religion]',
        content: `All persons shall be entitled to freedom of thought, conscience and religion and no person shall be hindered in the enjoyment thereof except as may be required by law to protect public safety, order, health, or morals, or the fundamental rights and freedoms of others. All persons who are fit and qualified to teach shall be entitled to establish and maintain private schools and institutions of learning, including religious schools.`,
        summary: 'Every Liberian has the right to their own beliefs and religion. The government cannot force anyone to practice a particular religion.',
        tags: ['religion', 'freedom of religion', 'conscience'], chapter: 'Chapter 2',
      },
      {
        id: 'art15', number: 15, title: 'Article 15 [Freedom of Expression]',
        content: `Every person shall have the right to freedom of expression, being fully responsible for the abuse thereof. This right shall not be curtailed, restricted or enjoined by Government save during an emergency declared in accordance with this Constitution. It includes freedom of speech and of the press, academic freedom to receive and impart knowledge and information.`,
        summary: 'Every Liberian has the right to speak freely, express opinions, and access information. This includes freedom of the press and academic freedom.',
        tags: ['free speech', 'press freedom', 'expression', 'media'], chapter: 'Chapter 2',
      },
      {
        id: 'art16', number: 16, title: 'Article 16 [Right to Life]',
        content: `No person shall be deprived of life by any person, including the State, without due process of law. Capital punishment shall be allowed only in cases of most serious crimes as prescribed by law.`,
        summary: 'Every person has the right to life. No one, including the government, can take a life without due process of law.',
        tags: ['right to life', 'death penalty', 'due process'], chapter: 'Chapter 2',
      },
      {
        id: 'art17', number: 17, title: 'Article 17 [Freedom of Assembly]',
        content: `All persons, at all times, in an orderly and peaceable manner, shall have the right to assemble and consult upon the common good, to instruct their representatives, to petition the Government or other functionaries for the redress of grievances, and to associate fully with others or refuse to associate in furthering and protecting their interests.`,
        summary: 'Liberians have the right to peacefully gather, protest, and petition the government.',
        tags: ['assembly', 'protest', 'association', 'petition'], chapter: 'Chapter 2',
      },
      {
        id: 'art18', number: 18, title: 'Article 18 [Right to Work]',
        content: `Every person shall have the right to work under satisfactory and productive conditions; to receive equal pay for equal work regardless of sex, creed, religion, ethnic background, place of origin or political affiliation; and to receive just remuneration for services rendered.`,
        summary: 'Every Liberian has the right to work in good conditions and receive equal pay for equal work.',
        tags: ['right to work', 'equal pay', 'employment', 'discrimination'], chapter: 'Chapter 2',
      },
      {
        id: 'art20', number: 20, title: 'Article 20 [Due Process]',
        content: `No person shall be deprived of life, liberty, security of the person, property, privilege or any other right except as the outcome of a hearing judgment consistent with the provisions laid down in this Constitution. Every person suspected or accused of committing a crime shall have the right to be represented by a lawyer of their choice, have the right to an interpreter, and the right to a speedy and public trial.`,
        summary: 'No one can be imprisoned without a fair legal process. Every accused person has the right to a lawyer, an interpreter, and a speedy public trial.',
        tags: ['due process', 'fair trial', 'legal rights', 'lawyer'], chapter: 'Chapter 2',
      },
      {
        id: 'art21', number: 21, title: 'Article 21 [Prohibition Against Arbitrary Arrest]',
        content: `No person shall be held in confinement, detention or under house arrest for more than 48 hours without being formally charged or released. Any person charged shall have the right to be brought before a court of law within 24 hours. No person shall be subjected to torture or cruel, inhuman or degrading treatment or punishment. Every accused person shall be presumed innocent until proven guilty.`,
        summary: 'You cannot be held by police for more than 48 hours without being charged. Torture is completely forbidden. Everyone is innocent until proven guilty.',
        tags: ['arrest', 'detention', 'torture', 'innocent until proven guilty'], chapter: 'Chapter 2',
      },
    ],
  },
  {
    id: 'chapter3', type: 'chapter', title: 'Chapter 3: Citizenship',
    articles: [
      {
        id: 'art27', number: 27, title: 'Article 27 [Citizenship by Birth]',
        content: `All persons who are Negroes or of Negro descent shall be eligible to become citizens of Liberia. Any person, at least one of whose parents was a citizen of Liberia at the time of the person's birth, shall be a citizen of Liberia.`,
        summary: 'A person is a citizen if at least one parent was Liberian, or if they were born in Liberia to a Liberian parent.',
        tags: ['citizenship', 'nationality', 'birth'], chapter: 'Chapter 3',
      },
      {
        id: 'art28', number: 28, title: 'Article 28 [Dual Citizenship]',
        content: `Any person who is a citizen of Liberia shall automatically lose their Liberian citizenship upon acquiring the citizenship of another country except in cases provided for in law. Any Liberian who acquires a foreign citizenship shall be required to renounce that citizenship in order to re-acquire Liberian citizenship.`,
        summary: 'Liberia does not generally allow dual citizenship. Becoming a citizen of another country means losing your Liberian citizenship.',
        tags: ['citizenship', 'dual citizenship', 'nationality'], chapter: 'Chapter 3',
      },
      {
        id: 'art29', number: 29, title: 'Article 29 [Duties of Citizens]',
        content: `All citizens shall have the duty to defend the Republic and to render national service as provided by law. Every citizen, resident alien and every body corporate shall have the duty to pay taxes as provided by law. All citizens shall have the duty to uphold and defend this Constitution and to respect the rights and freedoms of others.`,
        summary: 'Every Liberian has duties: defend the country, pay taxes, uphold the Constitution, and respect others.',
        tags: ['citizenship', 'duties', 'taxes', 'national service'], chapter: 'Chapter 3',
      },
    ],
  },
  {
    id: 'chapter4', type: 'chapter', title: 'Chapter 4: The Legislature',
    articles: [
      {
        id: 'art30', number: 30, title: 'Article 30 [The Legislature]',
        content: `The legislative power of the Republic shall be vested in the Legislature of Liberia which shall consist of two houses: a Senate and a House of Representatives. The Senate shall consist of two Senators elected from each county for a term of nine years on a staggered basis. The House of Representatives shall consist of Members apportioned among counties on the basis of population.`,
        summary: "Liberia's law-making body has two parts: the Senate (2 senators per county) and the House of Representatives.",
        tags: ['legislature', 'senate', 'congress', 'law-making', 'representatives'], chapter: 'Chapter 4',
      },
      {
        id: 'art34', number: 34, title: 'Article 34 [Powers of the Legislature]',
        content: `The Legislature shall have the power to make laws; to levy taxes; to borrow money on the credit of the Republic; to regulate commerce with foreign nations; to establish courts; to declare war; to raise and support the Armed Forces; to coin money and regulate the value thereof.`,
        summary: 'The Legislature makes laws, collects taxes, borrows money, regulates commerce, creates courts, and can declare war.',
        tags: ['legislature', 'powers', 'laws', 'taxes', 'war'], chapter: 'Chapter 4',
      },
      {
        id: 'art46', number: 46, title: 'Article 46 [Passage of Bills]',
        content: `Every bill or resolution passed by the Legislature shall, before it becomes law, be presented to the President of the Republic for approval. If approved, the President shall sign the bill. If the President does not approve, the President shall return it with objections. The Legislature may override a presidential veto by a two-thirds vote of all members of each house.`,
        summary: 'After the Legislature passes a law, the President must sign it. If refused, the Legislature can override with a two-thirds vote.',
        tags: ['bills', 'laws', 'veto', 'president', 'legislature'], chapter: 'Chapter 4',
      },
    ],
  },
  {
    id: 'chapter5', type: 'chapter', title: 'Chapter 5: The Executive',
    articles: [
      {
        id: 'art50', number: 50, title: 'Article 50 [Executive Power]',
        content: `The executive power of the Republic shall be vested in the President who shall be the Head of State, Head of Government and Commander-in-Chief of the Armed Forces of Liberia. The President and Vice President shall be elected jointly by universal adult suffrage of registered voters.`,
        summary: "The President is Liberia's head of state, head of government, and commander of the military.",
        tags: ['president', 'executive', 'elections', 'commander-in-chief'], chapter: 'Chapter 5',
      },
      {
        id: 'art52', number: 52, title: 'Article 52 [Qualifications for President]',
        content: `A person shall be eligible for election to the office of President if that person is a citizen of Liberia; is of Liberian parentage; has attained the age of 35 years; has been a resident of the Republic ten years prior to the elections; and is the holder of a Senior High School Diploma or its equivalent.`,
        summary: 'To run for President: must be a Liberian citizen, at least 35 years old, lived in Liberia 10 years, and hold a high school diploma.',
        tags: ['president', 'qualifications', 'elections', 'requirements'], chapter: 'Chapter 5',
      },
      {
        id: 'art53', number: 53, title: 'Article 53 [Presidential Term]',
        content: `The President and Vice President shall hold office for a term of six years commencing from the date of inauguration, and shall be eligible for re-election to one additional term. No person who has served two terms of six years each shall again be eligible for election as President.`,
        summary: 'The President serves a 6-year term and can be re-elected only once — a maximum of 12 years.',
        tags: ['term limits', 'president', 'six years', 'elections'], chapter: 'Chapter 5',
      },
      {
        id: 'art54', number: 54, title: 'Article 54 [Presidential Powers]',
        content: `The President shall have the power to: sign or veto legislation; nominate and appoint Cabinet Ministers, Ambassadors, and other senior officials subject to Senate confirmation; conduct foreign relations and negotiate treaties subject to ratification by the Legislature; and grant pardons, reprieves, and amnesty.`,
        summary: 'The President can sign or reject laws, appoint officials, conduct foreign relations, negotiate treaties, and grant pardons.',
        tags: ['president', 'powers', 'veto', 'appointments', 'pardons'], chapter: 'Chapter 5',
      },
    ],
  },
  {
    id: 'chapter6', type: 'chapter', title: 'Chapter 6: The Judiciary',
    articles: [
      {
        id: 'art65', number: 65, title: 'Article 65 [Judicial Power]',
        content: `The Judicial Power of the Republic shall be vested in a Supreme Court and such subordinate courts as the Legislature may from time to time establish. The courts shall apply both statutory and customary laws. Judgments of the Supreme Court shall be final and binding and shall not be subject to appeal or review by any other branch of government.`,
        summary: "Judicial power belongs to the Supreme Court and lower courts. The Supreme Court's decisions are final.",
        tags: ['judiciary', 'supreme court', 'courts', 'justice'], chapter: 'Chapter 6',
      },
      {
        id: 'art66', number: 66, title: 'Article 66 [Supreme Court Composition]',
        content: `The Supreme Court shall consist of a Chief Justice and four Associate Justices, any three of whom shall constitute a quorum. The Chief Justice shall preside at all sessions of the Supreme Court and shall preside at all impeachment trials of the President. All final judgments shall be in writing and published.`,
        summary: 'The Supreme Court has a Chief Justice and four Associate Justices. The Chief Justice also presides over presidential impeachment trials.',
        tags: ['supreme court', 'chief justice', 'judiciary', 'impeachment'], chapter: 'Chapter 6',
      },
      {
        id: 'art73', number: 73, title: 'Article 73 [Tenure of Judges]',
        content: `The Chief Justice and Associate Justices of the Supreme Court and the judges of subordinate courts of record shall hold office during good behavior. They shall be nominated by the President and confirmed by the Senate and shall not be removed except by impeachment.`,
        summary: 'Judges serve as long as they behave properly, protecting judicial independence from political pressure.',
        tags: ['judges', 'judiciary', 'independence', 'impeachment', 'tenure'], chapter: 'Chapter 6',
      },
    ],
  },
  {
    id: 'chapter7', type: 'chapter', title: 'Chapter 7: General Provisions',
    articles: [
      {
        id: 'art80', number: 80, title: 'Article 80 [Elections and Voting Rights]',
        content: `Every citizen of eighteen years of age or above shall have the right to vote in public elections and referenda. Voting shall be by secret ballot, and every person entitled to vote shall be free to vote without hindrance, coercion or inducement.`,
        summary: 'Every Liberian citizen aged 18 or older has the right to vote by secret ballot. No one can be forced or bribed regarding their vote.',
        tags: ['voting', 'elections', 'rights', 'democracy', 'secret ballot'], chapter: 'Chapter 7',
      },
      {
        id: 'art89', number: 89, title: 'Article 89 [Amendment of the Constitution]',
        content: `Any proposal to amend or revise this Constitution shall be submitted to the Legislature by either the Executive or by petition of not fewer than 10,000 citizens. Amendments shall be approved by two-thirds of the membership of both Houses. Approved amendments shall then be submitted to the people in a referendum.`,
        summary: 'Changing the Constitution requires a proposal, two-thirds of the Legislature, and a public referendum.',
        tags: ['amendment', 'constitution', 'reform', 'referendum'], chapter: 'Chapter 7',
      },
      {
        id: 'art90', number: 90, title: 'Article 90 [Prohibition on Conflict of Interest]',
        content: `No person holding public office shall engage in any other activity which shall be against the public interest, nor shall any such person use his or her office to enrich himself or herself or others at the expense of the Republic. Any public official convicted of such an offense shall be sentenced to imprisonment and shall forfeit all assets unlawfully acquired.`,
        summary: 'Public officials cannot use their position for personal gain. Officials convicted of corruption must go to prison and return all stolen assets.',
        tags: ['corruption', 'public office', 'conflict of interest', 'accountability'], chapter: 'Chapter 7',
      },
    ],
  },
];