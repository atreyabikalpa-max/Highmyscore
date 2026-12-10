// Add or change quiz questions here. Each subject needs 5 questions.
// The answer must match one of the options exactly.

const questions = {
  Physics: [
    {
      question: "A car speeds up from rest at 2 m/s². How fast is it going after 5 seconds?",
      options: ["5 m/s", "7 m/s", "10 m/s", "20 m/s"],
      answer: "10 m/s",
      why: "v = u + at, so 0 + 2 × 5 = 10 m/s."
    },
    {
      question: "What is the SI unit of electric charge?",
      options: ["Volt", "Coulomb", "Ampere", "Ohm"],
      answer: "Coulomb",
      why: "Charge is measured in coulombs. Amperes measure how fast charge flows."
    },
    {
      question: "Two 6 Ω resistors are joined in parallel. What is the total resistance?",
      options: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"],
      answer: "3 Ω",
      why: "Two equal resistors in parallel give half of one: 6 ÷ 2 = 3 Ω."
    },
    {
      question: "Which of these can travel through a vacuum?",
      options: ["Sound", "Light", "Ripples on water", "Seismic waves"],
      answer: "Light",
      why: "Light is electromagnetic and needs no material to move through."
    },
    {
      question: "A bike doubles its speed. What happens to its kinetic energy?",
      options: ["It doubles", "It stays the same", "It halves", "It becomes four times as large"],
      answer: "It becomes four times as large",
      why: "Kinetic energy is ½mv², so doubling v multiplies it by four."
    },
  ],

  Chemistry: [
    {
      question: "What does an element’s atomic number count?",
      options: ["Protons", "Neutrons", "Protons and neutrons", "Electron shells"],
      answer: "Protons",
      why: "The number of protons decides which element it is."
    },
    {
      question: "How many moles are in 36 g of water?",
      options: ["1", "2", "18", "36"],
      answer: "2",
      why: "One mole of water is 18 g, so 36 ÷ 18 = 2."
    },
    {
      question: "What kind of bond holds sodium chloride together?",
      options: ["Covalent", "Metallic", "Ionic", "Hydrogen"],
      answer: "Ionic",
      why: "Sodium gives an electron to chlorine, and the two ions attract."
    },
    {
      question: "What is the pH of 0.01 M hydrochloric acid?",
      options: ["1", "2", "7", "12"],
      answer: "2",
      why: "HCl ionises fully, so pH = −log(0.01) = 2."
    },
    {
      question: "Which of these is an alkane?",
      options: ["C₂H₄", "C₂H₂", "C₃H₈", "C₆H₆"],
      answer: "C₃H₈",
      why: "Alkanes follow CₙH₂ₙ₊₂. Propane, C₃H₈, fits."
    },
  ],

  Maths: [
    {
      question: "What is the derivative of x³?",
      options: ["3x²", "x²", "3x", "x⁴ ÷ 4"],
      answer: "3x²",
      why: "Bring the power down and reduce it by one."
    },
    {
      question: "What is sin²θ + cos²θ?",
      options: ["0", "1", "2", "sin 2θ"],
      answer: "1",
      why: "This is the Pythagorean identity. It holds for every angle."
    },
    {
      question: "What is log₁₀ 1000?",
      options: ["10", "100", "3", "30"],
      answer: "3",
      why: "10³ = 1000, so the log is 3."
    },
    {
      question: "In how many orders can you arrange 4 different books on a shelf?",
      options: ["4", "16", "12", "24"],
      answer: "24",
      why: "4 × 3 × 2 × 1 = 24."
    },
    {
      question: "What is the slope of y = 3x − 7?",
      options: ["−7", "3", "7", "−3"],
      answer: "3",
      why: "In y = mx + c, the slope is m."
    },
  ],

  Biology: [
    {
      question: "Where does a cell make most of its ATP?",
      options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"],
      answer: "Mitochondria",
      why: "Mitochondria release energy from food during respiration."
    },
    {
      question: "In DNA, which base pairs with adenine?",
      options: ["Thymine", "Cytosine", "Guanine", "Uracil"],
      answer: "Thymine",
      why: "A pairs with T, and C pairs with G. Uracil is found in RNA."
    },
    {
      question: "Which part of blood carries oxygen?",
      options: ["Platelets", "Red blood cells", "White blood cells", "Antibodies"],
      answer: "Red blood cells",
      why: "Red blood cells contain haemoglobin, which binds oxygen."
    },
    {
      question: "Which gas do plants take in for photosynthesis?",
      options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"],
      answer: "Carbon dioxide",
      why: "Carbon dioxide and water become glucose and oxygen."
    },
    {
      question: "Two Tt pea plants are crossed, and T (tall) is dominant. What fraction of offspring should be short?",
      options: ["1/2", "1/4", "3/4", "None"],
      answer: "1/4",
      why: "The cross gives TT, Tt, Tt and tt. Only tt is short."
    },
  ],

  Accounting: [
    {
      question: "Which equation must always balance?",
      options: ["Assets = Liabilities + Capital", "Assets = Capital − Liabilities", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"],
      answer: "Assets = Liabilities + Capital",
      why: "Everything a business owns is funded by lenders or owners."
    },
    {
      question: "Furniture is bought for cash. Which account is credited?",
      options: ["Furniture", "Cash", "Purchases", "Capital"],
      answer: "Cash",
      why: "Cash goes out, so Cash is credited and Furniture is debited."
    },
    {
      question: "Which of these is a current asset?",
      options: ["Land", "Machinery", "Inventory", "Building"],
      answer: "Inventory",
      why: "Inventory is expected to be sold within a year."
    },
    {
      question: "A machine costs Rs 100,000, lasts 9 years and has a scrap value of Rs 10,000. What is the yearly straight-line depreciation?",
      options: ["Rs 9,000", "Rs 11,111", "Rs 90,000", "Rs 10,000"],
      answer: "Rs 10,000",
      why: "(100,000 − 10,000) ÷ 9 = Rs 10,000."
    },
    {
      question: "What does a trial balance check?",
      options: ["That the business made a profit", "That total debits equal total credits", "That cash is in the bank", "That tax has been paid"],
      answer: "That total debits equal total credits",
      why: "It tests the arithmetic. It does not prove every entry is right."
    },
  ],

  Economics: [
    {
      question: "The price of a normal good rises and nothing else changes. Quantity demanded…",
      options: ["falls", "rises", "stays the same", "doubles"],
      answer: "falls",
      why: "That is the law of demand."
    },
    {
      question: "What is opportunity cost?",
      options: ["The price on the label", "The value of the next best choice you gave up", "The cost of making one more unit", "Money already spent"],
      answer: "The value of the next best choice you gave up",
      why: "Choosing one thing means giving up the best alternative."
    },
    {
      question: "What is a market with only one seller called?",
      options: ["Oligopoly", "Perfect competition", "Monopoly", "Duopoly"],
      answer: "Monopoly",
      why: "“Mono” means one."
    },
    {
      question: "What is inflation?",
      options: ["A fall in unemployment", "A rise in one product’s price", "A rise in exports", "A general rise in prices over time"],
      answer: "A general rise in prices over time",
      why: "It is about the overall price level, not a single product."
    },
    {
      question: "Price rises 10% and quantity demanded falls 20%. Demand is…",
      options: ["inelastic", "elastic", "unit elastic", "perfectly inelastic"],
      answer: "elastic",
      why: "20 ÷ 10 = 2 in size. Anything above 1 is elastic."
    },
  ],

  MAT: [
    {
      question: "What comes next? 2, 6, 12, 20, …",
      options: ["28", "30", "32", "24"],
      answer: "30",
      why: "The gaps are 4, 6, 8, so the next gap is 10."
    },
    {
      question: "If CAT is written as DBU, how is DOG written?",
      options: ["EPH", "EPG", "CNF", "FQI"],
      answer: "EPH",
      why: "Each letter moves one step forward."
    },
    {
      question: "Ram is Sita’s brother. Sita is Hari’s mother. How is Ram related to Hari?",
      options: ["Father", "Cousin", "Uncle", "Grandfather"],
      answer: "Uncle",
      why: "A mother’s brother is an uncle."
    },
    {
      question: "What is the angle between the hands of a clock at 3:00?",
      options: ["30°", "60°", "120°", "90°"],
      answer: "90°",
      why: "Each hour is 30°, and 3 × 30 = 90°."
    },
    {
      question: "Which number is the odd one out?",
      options: ["3", "5", "9", "11"],
      answer: "9",
      why: "9 = 3 × 3. The others are prime."
    },
  ],

  Finance: [
    {
      question: "What is the simple interest on Rs 10,000 at 8% a year for 2 years?",
      options: ["Rs 800", "Rs 1,600", "Rs 1,664", "Rs 16,000"],
      answer: "Rs 1,600",
      why: "10,000 × 0.08 × 2 = Rs 1,600."
    },
    {
      question: "Rs 1,000 grows at 10% a year, compounded yearly. What is it worth after 2 years?",
      options: ["Rs 1,200", "Rs 1,100", "Rs 1,221", "Rs 1,210"],
      answer: "Rs 1,210",
      why: "1,000 × 1.1 × 1.1 = Rs 1,210."
    },
    {
      question: "Someone who buys shares in a company becomes…",
      options: ["a lender", "a part owner", "an employee", "an auditor"],
      answer: "a part owner",
      why: "A share is a small piece of ownership."
    },
    {
      question: "What is spreading money across different investments called?",
      options: ["Diversification", "Depreciation", "Leverage", "Arbitrage"],
      answer: "Diversification",
      why: "If one investment falls, the others may not."
    },
    {
      question: "Current assets are Rs 200,000 and current liabilities are Rs 100,000. What is the current ratio?",
      options: ["0.5", "1", "2", "3"],
      answer: "2",
      why: "200,000 ÷ 100,000 = 2."
    },
  ]
};
