import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import {
  CopyEmailButton,
  GmailIcon,
  HeroStats,
  ProjectExplorer,
  SkillHelper,
  SkillMatrix,
  type Project,
  type SkillGroup,
} from "@/components/PortfolioInteractions";

/* -------------------------------------------------------------------------- */
/* CONTACT                                                                    */
/* -------------------------------------------------------------------------- */

const EMAIL = "minhajulkhairi@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const GITHUB = "https://github.com/MinhajulKhairi";
const LINKEDIN = "https://www.linkedin.com/in/minhajulkhairi/";
const CV_PDF = "/Minhajul_Yusri_Khairi-CV.pdf";

/* -------------------------------------------------------------------------- */
/* PROJECTS — plain English                                                   */
/* -------------------------------------------------------------------------- */

const PROJECTS: Project[] = [
  /* ═══════════════ A · BUSINESS & BANKING ANALYTICS ═══════════════ */
  {
    id: "churn",
    group: "business",
    categoryLabel: "Customer Analytics",
    date: "Nov 2026",
    role: "Personal Project",
    title: "Which Bank Customers Are Worth Keeping?",
    short:
      "Helps a bank decide who should get a retention offer, so a limited budget goes to the customers who actually bring in profit.",
    dataLabel: "Simulated",
    badges: [
      {
        text: "+47.5% profit",
        tone: "emerald",
        title: "Simulated net profit vs. the usual rule of contacting everyone with churn risk above 0.50",
      },
      {
        text: "Won 20/20 scenarios",
        tone: "neutral",
        title: "Still ahead after changing offer cost and success rate in 20 combinations",
      },
    ],
    overview: {
      problem:
        "A bank has a limited budget for retention offers such as cashback. The usual rule sends an offer to every customer whose churn probability is above 0.50. That spends money on customers who bring in little revenue, including accounts with a zero balance. The real question is not \"who will leave?\" but \"who is worth keeping?\"",
      approach: [
        "Data: 10,000 bank customers with balance, products, activity, and whether they left. Cleaned and split 80/20 so the final test used customers the model had never seen.",
        "Explored customer segments around three business questions: does balance matter, does the number of products matter, and how do age and activity work together?",
        "Built a churn model (LightGBM) and checked that its probabilities are trustworthy, because they are multiplied by money in the next step.",
        "Gave each customer a value score: Expected Net Value (ENV) = churn probability × offer success rate × yearly revenue − offer cost. Then ranked customers by ENV instead of churn risk.",
      ],
      findings: [
        "Ranking by value earned €280,918, which is 47.5% more than the usual 0.50 rule (€190,403). The usual rule spent 23% of its offers (59 of 254) on zero-balance accounts; value ranking spent none.",
        "On the same €15,000 budget, value ranking reached fewer churners (86 vs 94) but earned 37.3% more. Saving the right customers matters more than saving the most customers.",
        "Two customers can look identical to a churn model and still deserve opposite decisions: both had a 96% churn risk, but one held €163,146 and the other €0.",
      ],
      findingCharts: [
        {
          kind: "line",
          title: "Cumulative profit: rank by value vs. rank by risk",
          caption: "2,000 test customers · simulated",
          xLabel: "Customers who receive an offer (best-ranked first)",
          yLabel: "Net profit in thousand euros",
          yPrefix: "€",
          ySuffix: "K",
          series: [
            { key: "a", name: "Ranked by value (ENV)", color: "#059669" },
            { key: "b", name: "Ranked by churn risk", color: "#94A3B8" },
          ],
          markers: [
            { x: 100, label: "€15K budget (100)" },
            { x: 254, label: "Risk > 0.50 (254)" },
            { x: 768, label: "ENV > 0 (768)" },
          ],
          points: [
              { x: 0, a: 0, b: 0 },
              { x: 25, a: 40.0, b: 28.4 },
              { x: 50, a: 70.9, b: 53.4 },
              { x: 75, a: 100.5, b: 73.5 },
              { x: 100, a: 129.9, b: 94.6 },
              { x: 125, a: 153.7, b: 110.7 },
              { x: 150, a: 174.2, b: 126.0 },
              { x: 175, a: 196.8, b: 148.0 },
              { x: 200, a: 209.1, b: 166.4 },
              { x: 225, a: 222.2, b: 176.5 },
              { x: 250, a: 232.8, b: 189.6 },
              { x: 254, a: 232.9, b: 190.4 },
              { x: 275, a: 241.4, b: 199.5 },
              { x: 300, a: 247.5, b: 209.2 },
              { x: 325, a: 256.5, b: 211.5 },
              { x: 350, a: 262.8, b: 213.5 },
              { x: 375, a: 267.3, b: 221.6 },
              { x: 400, a: 268.2, b: 223.6 },
              { x: 425, a: 271.9, b: 228.2 },
              { x: 450, a: 277.7, b: 238.7 },
              { x: 475, a: 281.0, b: 243.6 },
              { x: 500, a: 283.9, b: 239.9 },
              { x: 525, a: 285.3, b: 246.5 },
              { x: 550, a: 287.8, b: 249.1 },
              { x: 575, a: 290.0, b: 252.0 },
              { x: 600, a: 290.7, b: 260.1 },
              { x: 625, a: 293.9, b: 259.0 },
              { x: 650, a: 294.2, b: 258.5 },
              { x: 675, a: 290.4, b: 259.8 },
              { x: 700, a: 288.2, b: 260.6 },
              { x: 725, a: 285.8, b: 258.4 },
              { x: 750, a: 283.6, b: 258.2 },
              { x: 768, a: 280.9, b: 257.1 },
              { x: 775, a: 283.1, b: 256.0 },
              { x: 800, a: 282.0, b: 255.1 },
              { x: 825, a: 281.4, b: 256.8 },
              { x: 850, a: 282.4, b: 260.3 },
              { x: 875, a: 280.7, b: 260.5 },
              { x: 900, a: 279.3, b: 260.7 },
              { x: 925, a: 276.8, b: 258.7 },
              { x: 950, a: 275.5, b: 257.4 },
              { x: 975, a: 271.8, b: 253.7 },
              { x: 1000, a: 272.5, b: 256.0 },
              { x: 1025, a: 271.3, b: 253.8 },
              { x: 1050, a: 276.4, b: 250.1 },
              { x: 1075, a: 274.8, b: 249.0 },
              { x: 1100, a: 274.1, b: 247.0 },
              { x: 1125, a: 271.3, b: 246.8 },
              { x: 1150, a: 267.5, b: 246.5 },
              { x: 1175, a: 265.8, b: 244.0 },
              { x: 1200, a: 263.7, b: 241.1 },
              { x: 1225, a: 260.0, b: 241.1 },
              { x: 1250, a: 257.2, b: 237.4 },
              { x: 1275, a: 253.6, b: 235.2 },
              { x: 1300, a: 250.2, b: 231.4 },
              { x: 1325, a: 246.7, b: 229.0 },
              { x: 1350, a: 243.2, b: 226.7 },
              { x: 1375, a: 239.6, b: 222.9 },
              { x: 1400, a: 235.9, b: 219.2 },
              { x: 1425, a: 232.3, b: 218.6 },
              { x: 1450, a: 228.6, b: 218.3 },
              { x: 1475, a: 224.9, b: 218.3 },
              { x: 1500, a: 221.2, b: 214.6 },
              { x: 1525, a: 217.5, b: 212.2 },
              { x: 1550, a: 213.7, b: 208.5 },
              { x: 1575, a: 210.0, b: 207.3 },
              { x: 1600, a: 206.3, b: 203.5 },
              { x: 1625, a: 202.5, b: 199.8 },
              { x: 1650, a: 198.8, b: 197.0 },
              { x: 1675, a: 195.0, b: 195.0 },
              { x: 1700, a: 191.3, b: 191.2 },
              { x: 1725, a: 187.5, b: 187.5 },
              { x: 1750, a: 183.8, b: 183.8 },
              { x: 1775, a: 180.0, b: 180.0 },
              { x: 1800, a: 176.3, b: 176.3 },
              { x: 1825, a: 172.5, b: 172.5 },
              { x: 1850, a: 168.8, b: 168.8 },
              { x: 1875, a: 165.0, b: 165.0 },
              { x: 1900, a: 161.3, b: 161.3 },
              { x: 1925, a: 157.5, b: 157.5 },
              { x: 1950, a: 153.8, b: 153.8 },
              { x: 1975, a: 150.0, b: 150.0 },
              { x: 2000, a: 146.3, b: 146.3 }
          ],
        },
      ],
      results: [
        {
          value: "+47.5%",
          label: "More net profit than the usual rule",
          detail:
            "Baseline: offers to everyone with churn risk above 0.50 (€190.4K). Value rule: €280.9K. Simulated on 2,000 test customers.",
          tone: "emerald",
        },
        {
          value: "+37.3%",
          label: "More profit on the same €15,000 budget",
          detail:
            "Both strategies contact 100 customers. Top 100 by value earned €129.9K vs €94.6K for the top 100 by churn risk.",
          tone: "cobalt",
        },
        {
          value: "20 / 20",
          label: "Assumption scenarios won",
          detail:
            "Offer success rate (10–50%) and cost (€50–500) were changed in 20 combinations. The value rule earned more in every one and never lost money; the usual rule lost money in 3.",
          tone: "neutral",
        },
      ],
      resultCharts: [
        {
          kind: "table",
          title: "Strategy comparison",
          caption: "Simulated on 2,000 test customers",
          columns: ["Strategy", "Contacted", "Zero-balance", "Churners reached", "Offer cost", "Net profit"],
          rows: [
            { cells: ["Usual rule: risk > 0.50", "254", "59", "202", "€38,100", "€190,403"] },
            { cells: ["Value rule: ENV > 0", "768", "0", "263", "€115,200", "€280,918"], highlight: true },
            { cells: ["Top 100 by risk", "100", "22", "94", "€15,000", "€94,556"] },
            { cells: ["Top 100 by value", "100", "0", "86", "€15,000", "€129,858"], highlight: true },
          ],
        },
      ],
      impact: [
        "Replace the 0.50 churn threshold with a value rule: send an offer only when its expected value is positive (ENV > 0).",
        "When the budget is fixed, rank customers by expected value and stop when the money runs out. With €15,000, that means the top 100 on the priority list.",
        "Prioritize inactive customers aged 45–60 who still hold a balance, and run a re-activation program for inactive customers over 45.",
        "For customers with 3 or more products (82% churn), review whether the products fit their needs before offering cashback.",
      ],
    },
    technical: {
      dataset:
        "Bank Customer Churn Modelling (public Kaggle dataset): 10,000 customers in France, Germany, and Spain, 14 columns. Churn rate 20.4%; 36.2% of accounts have a zero balance; no missing values or duplicate IDs.",
      target:
        "Exited = 1 if the customer left the bank. Only 20.4% churned, so the classes are imbalanced and PR-AUC is the main metric.",
      features: [
        "10 original columns: credit score, country, gender, age, tenure, balance, number of products, credit card, active member, and estimated salary.",
        "4 engineered features: Balance_to_Salary (share of wallet), Is_Zero_Balance, Tenure_to_Age (relationship depth), and Active_Engagement_Score (products × active).",
        "Active_Engagement_Score gave a strong signal; Balance_to_Salary added little because salary in this dataset is spread uniformly at random.",
      ],
      modelSelection: [
        "Compared Logistic Regression, Random Forest, and LightGBM with 5-fold stratified cross-validation on the training set only.",
        "LightGBM, tuned with RandomizedSearchCV (40 combinations), led with PR-AUC 0.704 vs 0.685 (Random Forest) and 0.477 (Logistic Regression).",
        "The big jump from linear to tree models confirmed the non-linear patterns seen in EDA, such as the sharp risk jump at 3+ products.",
        "class_weight='balanced' did not improve ranking but broke calibration (Brier 0.196, worse than no model at all), so it was not used.",
      ],
      validation: [
        "EDA, encoding, tuning, and model choice used only the training set. The test set was used once, at the end.",
        "Test: PR-AUC 0.725, ROC-AUC 0.871, Brier 0.098, vs a no-model baseline of 0.204, 0.500, and 0.162.",
        "Isotonic and sigmoid calibration were tested with nested CV and did not improve the Brier score (0.1014 → 0.1017 and 0.1026), so the raw model was kept.",
        "Average predicted churn 0.2041 vs actual 0.2035. Expected profit (€295,034) was within 4.8% of the simulated result (€280,918).",
      ],
      errorHandling: [
        "Wrong predictions are priced in: every offer to a customer who would have stayed costs €150, so ENV only targets customers whose expected saved revenue outweighs that risk.",
        "Under pessimistic assumptions the usual rule lost up to €69,874, while the value rule never lost money, because its target list shrinks automatically as offers get less effective.",
        "The real profit curve peaks at 627 customers, not at the ENV > 0 cutoff of 768. The cutoff was not tuned on the test set, to avoid leaking test results into the decision.",
      ],
      assumptions: [
        "Yearly revenue per customer = balance × 3% interest margin + €50 if the customer has a credit card.",
        "Each offer costs €150 and keeps 40% of the churners who receive it.",
        "Decisions use predicted probabilities; results are scored against what actually happened in the test set.",
      ],
      limitations: [
        "Revenue only counts interest margin and a credit card fee. Real low-balance accounts can still earn fee income (payroll, transfers, QRIS) that this dataset does not include.",
        "The 40% success rate is assumed and the same for everyone. A real campaign needs an A/B test or an uplift model.",
        "The dataset is public and partly artificial, so this proves the method, not real bank numbers.",
        "Looks one year ahead only; customer lifetime value is not included.",
      ],
    },
    tools: ["Python", "pandas", "LightGBM", "scikit-learn", "SHAP", "Google Colab"],
    skills: ["Python", "Machine Learning", "Data Cleaning & EDA", "Google Colab", "GitHub"],
    image: "/projects/churn.png",
    link: "https://github.com/MinhajulKhairi/bank-churn-casa-retention",
    linkLabel: "View on GitHub",
  },

  {
    id: "sv-decline",
    group: "business",
    categoryLabel: "Credit Card Analytics",
    date: "Nov 2026",
    role: "Personal Project",
    title: "Why Did Credit Card Spending Drop?",
    short:
      "Finds which merchants caused a drop in credit card spending, checks which changes are real, and flags the customers most likely to spend less next.",
    dataLabel: "Synthetic data",
    badges: [
      {
        text: "Airlines −13.9%",
        tone: "cobalt",
        title: "The only merchant group whose drop passed a significance test",
      },
      {
        text: "4.6× risk lift",
        tone: "neutral",
        title: "The 10% riskiest customers were 4.6× more likely to cut spending than average",
      },
    ],
    overview: {
      problem:
        "Credit card spending (sales volume) fell 0.8% in the second half of 2019 compared with a year earlier, right after growing 1.1% in the first half. Nobody knew why. The business needed to know which merchants caused the drop, whether it was real or just noise, and which customers to act on first.",
      approach: [
        "Data: 24.4 million synthetic transactions. Kept clean credit card purchases from 2017–2019 (no refunds, errors, fraud, or $0 amounts).",
        "KPI: spending per day, compared year over year, so months with different numbers of days don't distort the trend.",
        "Split the change into three drivers (LMDI decomposition): active customers, how often they buy, and how much they spend per purchase. Did this by merchant group, merchant code, and merchant.",
        "Checked which drops are real with a bootstrap test against a control year, then built a model that scores each customer's risk of spending less.",
      ],
      findings: [
        "Travel & Entertainment explained the whole drop (−$154.2K) while all other merchants grew (+$25.6K). Airlines was the only group with a statistically significant drop (−13.9%).",
        "Each merchant type dropped for a different reason: airlines lost customers, hotels saw fewer purchases, and travel agencies saw smaller purchases.",
        "The drop was concentrated: 232 customers made up 80% of the Travel & Entertainment decline. Customers with a high travel share and slowing purchases were the most at risk.",
      ],
      findingCharts: [
        {
          kind: "bars",
          title: "Change in spending by merchant group",
          caption: "Late 2019 vs late 2018 · USD",
          bars: [
            { label: "Airlines", value: -103.2, display: "−$103.2K", highlight: true },
            { label: "Hotels & Lodging", value: -43.0, display: "−$43.0K" },
            { label: "Car Rental", value: -8.0, display: "−$8.0K" },
            { label: "All other merchants", value: 25.6, display: "+$25.6K" },
            { label: "Total", value: -128.6, display: "−$128.6K" },
          ],
        },
      ],
      results: [
        {
          value: "−13.9%",
          label: "Airlines: the only real driver",
          detail:
            "95% confidence range −21.8% to −5.3%. In the control year (2018 vs 2017), no group dropped significantly.",
          tone: "cobalt",
        },
        {
          value: "4.6×",
          label: "Risk lift in the top 10%",
          detail:
            "39.6% of the customers the model flagged really cut spending, vs an 8.7% base rate.",
          tone: "emerald",
        },
        {
          value: "19.8%",
          label: "Of the next drop caught early",
          detail:
            "Scored at the June 2019 cutoff, the top 10% (91 customers) accounted for 19.8% of the Jul–Sep 2019 spending drop.",
          tone: "neutral",
        },
      ],
      resultCharts: [
        {
          kind: "bars",
          title: "How well each method finds customers who will spend less",
          caption: "Share who really cut spending · test months",
          bars: [
            { label: "All customers (base rate)", value: 8.7, display: "8.7%" },
            { label: "Top 10% by simple rule", value: 29.5, display: "29.5%" },
            { label: "Top 10% by LightGBM", value: 39.6, display: "39.6%", highlight: true },
          ],
        },
      ],
      impact: [
        "Win back lost airline customers with offers targeted at airline merchant codes.",
        "Match the offer to the driver: frequency promos for hotels, instalment offers for travel agencies.",
        "Score customers every month and focus retention on the top 10%.",
        "Run each campaign as an A/B test, because the model predicts risk but does not prove cause.",
      ],
    },
    technical: {
      dataset:
        "IBM TabFormer synthetic credit card transactions (Kaggle): 24.4 million transactions, 2,000 customers, 6,146 cards, and 109 merchant codes. Scope: credit cards only, 2017–2019.",
      target:
        "A customer-month is labeled 1 if spending in the next 3 months falls below 70% of that customer's average quarterly spending over the past 12 months. Base rate in the test period: 8.7%.",
      features: [
        "28 features per customer-month: spending and transaction counts over 1, 3, 6, and 12 months, momentum ratios, travel and online share, ticket size, variability, recency, merchant variety, plus profile data such as credit limit, utilization, and FICO score.",
        "Top SHAP drivers: a high travel share, fewer transactions in the last 3 months, volatile spending, and slowing momentum.",
      ],
      modelSelection: [
        "Compared a simple rule, Logistic Regression, and LightGBM, choosing on a separate validation period.",
        "Validation PR-AUC: LightGBM 0.445, Logistic Regression 0.429, rule 0.391. LightGBM was kept, with shallow trees and strong regularization to limit overfitting.",
      ],
      validation: [
        "Time-based split: train on cutoffs Dec 2017–Sep 2018, validate on Dec 2018–Feb 2019, test on Jun–Sep 2019. No shuffling, so the model never sees the future.",
        "Test: ROC-AUC 0.807, PR-AUC 0.470, and 39.6% precision in the top 10%, vs 0.749, 0.370, and 29.5% for the rule baseline.",
        "Root-cause results were checked with a per-customer bootstrap (2,000 repeats). At merchant-code level, the number of \"significant\" codes matched the control year (a multiple-testing effect), so only the one consistent with the decomposition was reported.",
      ],
      errorHandling: [
        "Some flagged customers are not unhappy: travel spending is irregular, so a \"drop\" can simply mean no trip was planned. That is why campaigns should be A/B tested before scaling.",
      ],
      limitations: [
        "The data is synthetic, so the findings show the method, not a real bank's results.",
        "The model predicts who will spend less; it does not prove why.",
        "LightGBM is only moderately better than a simple rule (PR-AUC 0.47 vs 0.37).",
        "A per-merchant forecast did not beat a naive baseline, so it was replaced by the bootstrap test.",
        "Jan–Feb 2020 was excluded because of an anomaly in how the data was generated.",
      ],
    },
    tools: ["Python", "pandas", "LightGBM", "scikit-learn", "SHAP", "Google Colab"],
    skills: ["Python", "Machine Learning", "Data Cleaning & EDA", "Google Colab", "GitHub"],
    image: "/projects/sv-decline.png",
    // TODO: ganti dengan URL repo project SV setelah repo dibuat public
    link: "https://github.com/MinhajulKhairi/credit-card-spending-volume-diagnostics",
    linkLabel: "View on GitHub",
  },

  /* ═══════════════ B · MACHINE LEARNING & AI ═══════════════ */
  {
    id: "absa",
    group: "ml",
    categoryLabel: "Language AI",
    date: "Oct 2025 — Jan 2026",
    role: "Undergraduate Thesis",
    title: "Reading Student Reviews Automatically",
    short:
      "An AI model that reads student reviews in Indonesian and tells whether each part of campus service is praised or criticized.",
    badges: [
      { text: "75.49% F1", tone: "cobalt", title: "Macro F1-score on real reviews the model had never seen" },
      { text: "4 service areas", tone: "neutral" },
    ],
    overview: {
      problem:
        "Reading campus service reviews by hand is slow, and one review often talks about several things at once, such as lecturers and facilities. A single positive or negative score hides which part needs fixing, and there were very few labeled reviews to learn from.",
      approach: [
        "Used persona-based prompts with an AI chatbot (LLM) to write 1,000+ realistic Indonesian campus reviews as training data.",
        "Cleaned the text, including an Indonesian slang dictionary, so informal writing is understood.",
        "Fine-tuned IndoBERT, an Indonesian language model, to judge 4 service areas at once.",
        "Tested only on real student reviews it had never seen, then deployed it in a Streamlit dashboard.",
      ],
      findings: [
        "Practice data written by AI was enough to train a usable model when real labeled reviews were scarce.",
        "Real reviews are harder: the score dropped from 88.68% on AI-written test data to 75.49% on real reviews, a 13-point gap worth knowing before deployment.",
        "Judging each area separately reveals mixed reviews, such as good facilities but slow academic services, that a single score would hide.",
      ],
      results: [
        {
          value: "75.49%",
          label: "Macro F1 on unseen real reviews",
          detail: "vs 88.68% on AI-written test data. Macro F1 counts every label equally.",
          tone: "cobalt",
        },
        {
          value: "47.17%",
          label: "Exact-match accuracy (real reviews)",
          detail: "A much stricter test: all 4 areas must be right at once (72.11% on AI-written data).",
          tone: "neutral",
        },
        {
          value: "< 0.75",
          label: "Confidence sent to human review",
          detail: "Uncertain predictions are flagged instead of shown as fact.",
          tone: "emerald",
        },
      ],
      impact: [
        "Faculty staff can see, per service area, what students praise or complain about.",
        "Low-confidence results go to a person for review, so the dashboard supports decisions instead of replacing them.",
      ],
    },
    technical: {
      dataset:
        "Training: 1,000+ Indonesian reviews generated with persona-based prompts. Testing: real student reviews about faculty services, never used in training.",
      target:
        "Multi-label: 4 service areas (academic services, support services, core facilities, supporting amenities) × 3 sentiments (negative, neutral, positive) = 12 labels.",
      features: [
        "Text normalization with an Indonesian slang dictionary before tokenization.",
        "Model: indobenchmark/indobert-base-p2, fine-tuned for multi-label classification. The highest-probability sentiment is picked for each area.",
      ],
      validation: [
        "Evaluated with macro F1 and exact-match (subset) accuracy, on both AI-written and real test sets.",
        "Real test: macro F1 75.49%, exact match 47.17%. AI-written test: 88.68% and 72.11%.",
      ],
      errorHandling: [
        "Every prediction has a confidence score; anything below 0.75 is marked \"Review needed\".",
        "Reviewers can correct the label in the dashboard, and corrections are saved in the prediction log.",
      ],
      limitations: [
        "Real test reviews come from one faculty, so results may not carry over to other campuses.",
        "The model is better at single labels than at getting all 4 areas right at once (47.17% exact match).",
      ],
    },
    tools: ["Python", "IndoBERT", "Hugging Face", "Streamlit"],
    skills: ["Python", "NLP", "Model Fine-Tuning", "Prompt Engineering", "Streamlit", "Google Colab", "GitHub"],
    image: "/projects/absa.png",
    link: "https://github.com/MinhajulKhairi/absa-mipa-unhas",
    linkLabel: "View on GitHub",
  },

  {
    id: "classify",
    group: "ml",
    categoryLabel: "Computer Vision",
    date: "Nov 2024",
    role: "AI Trainer",
    title: "Classify — Face-Based Attendance",
    short:
      "A camera-based attendance system that recognizes students' faces in real time, so no one has to call names.",
    badges: [
      { text: "0.995 mAP", tone: "emerald", title: "Detection score from 0 to 1 (mAP@0.5) on validation images" },
      { text: "Real-time", tone: "neutral" },
    ],
    overview: {
      problem:
        "Taking attendance by hand wastes class time and makes it easy for someone to sign in for a friend.",
      approach: [
        "Collected 3,873 face photos of 6 people from different angles and lighting, and labeled them in Roboflow.",
        "Added blur and grayscale augmentation so the model copes with real classroom conditions.",
        "Trained a YOLOv8m model to find and identify faces from a live camera.",
      ],
      findings: [
        "The model identified all 6 people with a 0.995 detection score (mAP@0.5) on validation images.",
        "It runs on a live camera feed, so attendance can be logged without calling names.",
      ],
      results: [
        {
          value: "0.995",
          label: "Detection score (mAP@0.5)",
          detail: "The standard accuracy test for object detection, from 0 to 1.",
          tone: "emerald",
        },
        {
          value: "6",
          label: "People recognized",
          detail: "One class per student; a small test group.",
          tone: "neutral",
        },
        {
          value: "Live",
          label: "Works with a live camera",
          detail: "Fast enough for a classroom setting.",
          tone: "cobalt",
        },
      ],
      impact: [
        "Shows how attendance could be logged automatically, cutting roll calls and making proxy sign-ins harder. Time savings were not measured.",
      ],
    },
    technical: {
      dataset:
        "3,873 labeled face images of 6 people, taken from different angles and lighting and annotated in Roboflow.",
      target: "6 classes, one per student identity (face detection + identification).",
      modelSelection: [
        "YOLOv8m, trained for 100 epochs at 640 px with AdamW (learning rate 0.001, momentum 0.9).",
      ],
      validation: [
        "On a separate validation set: mAP@0.5 = 0.995 and precision 0.995 across all classes; F1 reached 1.00 at a confidence of 0.8.",
      ],
      limitations: [
        "Only 6 people, photographed in similar settings. Near-perfect scores are unlikely to hold for a full class, so a larger test is needed.",
        "Not yet measured in real classes (time saved or error rate).",
      ],
    },
    tools: ["Python", "YOLOv8", "Roboflow"],
    skills: ["Python", "Machine Learning", "GitHub"],
    image: "/projects/classify.png",
    link: "https://github.com/MinhajulKhairi/Classify-Deep-Learning",
    linkLabel: "View on GitHub",
  },

  {
    id: "al-bayyan",
    group: "ml",
    categoryLabel: "Language AI",
    date: "Dec 2024",
    role: "Dataset Curator",
    title: "Al-Bayyan — Does a Fatwa Match Its Sources?",
    short:
      "Compares the meaning of a fatwa with Qur'an and Hadith passages to check how closely they align, not just whether they share words.",
    badges: [
      { text: "500+ text pairs", tone: "cobalt" },
      { text: "Semantic similarity", tone: "neutral" },
    ],
    overview: {
      problem:
        "Checking by hand whether a fatwa is in line with its religious sources takes a lot of time and expert reading.",
      approach: [
        "Collected and cleaned 500+ pairs of fatwa and source passages.",
        "Prepared the pairs so two AI models (IndoBERT and LSTM) could compare their meaning.",
        "Used a similarity score of 0.80 or higher to count a pair as aligned.",
      ],
      findings: [
        "Delivered a clean, ready-to-use dataset and pipeline for comparing how well the two models understand meaning.",
      ],
      results: [
        { value: "500+", label: "Text pairs prepared", detail: "Collected and cleaned for modeling.", tone: "neutral" },
        {
          value: "0.80",
          label: "Alignment threshold",
          detail: "Cosine similarity of 0.80 or higher counts as a match.",
          tone: "cobalt",
        },
        { value: "2", label: "Models compared", detail: "IndoBERT and LSTM.", tone: "emerald" },
      ],
    },
    technical: {
      dataset: "500+ Indonesian text pairs of fatwa rulings and Qur'an/Hadith passages.",
      target: "A similarity score between a fatwa and a source passage; 0.80 or higher counts as aligned.",
      modelSelection: ["IndoBERT embeddings compared with an LSTM baseline using cosine similarity."],
      limitations: [
        "My role was dataset curation. This portfolio does not report a final accuracy comparison between the two models, so the project shows data preparation, not a model result.",
      ],
    },
    tools: ["Python", "IndoBERT", "LSTM"],
    skills: ["Python", "NLP", "Data Cleaning & EDA"],
    image: "/projects/al-bayyan.png",
    link: "https://drive.google.com/file/d/1anwSQBoekUcsxOAB7OPtAQno_aNs1EhT/view?usp=sharing",
    linkLabel: "View document",
  },

  /* ═══════════════ C · ADDITIONAL TECHNICAL PROJECTS ═══════════════ */
  {
    id: "sweetlife",
    group: "additional",
    categoryLabel: "Health + ML",
    date: "2024",
    role: "Machine Learning Developer",
    title: "SweetLife — Diabetes Risk Checker",
    short: "A website that estimates a person's diabetes risk from basic health information.",
    badges: [
      { text: "Random Forest", tone: "emerald" },
      { text: "Web app", tone: "neutral" },
    ],
    overview: {
      problem: "Early diabetes screening helps people act sooner, but not everyone can easily get checked.",
      approach: [
        "Cleaned and explored health data.",
        "Trained a Random Forest model to classify diabetes risk.",
        "Connected the model to a website for instant results.",
      ],
      results: [
        { value: "Instant", label: "Risk estimate", detail: "Users enter health details and get a result right away.", tone: "emerald" },
        { value: "Web", label: "Easy to use online", detail: "No installation needed.", tone: "cobalt" },
        { value: "RF", label: "Random Forest model", detail: "Combines many decision trees.", tone: "neutral" },
      ],
    },
    technical: {
      dataset: "Structured health data with clinical indicators.",
      limitations: ["Built for learning purposes. It is not a medical diagnosis."],
    },
    tools: ["Python", "Scikit-learn", "Random Forest"],
    skills: ["Python", "Machine Learning", "Data Cleaning & EDA", "GitHub"],
    image: "/projects/sweetlife.jpeg",
    link: "https://github.com/MinhajulKhairi/DM-ML24-Projeck",
    linkLabel: "View on GitHub",
  },

  {
    id: "car-rental",
    group: "additional",
    categoryLabel: "Web App",
    date: "Jun 2024",
    role: "Full-stack Developer",
    title: "Car Rental Website",
    short:
      "A website where customers can find, book, and pay for a rental car, while admins manage the cars and bookings.",
    badges: [
      { text: "React + Flask", tone: "cobalt" },
      { text: "2 user roles", tone: "neutral" },
    ],
    overview: {
      problem: "Managing rentals by hand leads to double bookings and slow payment checks.",
      approach: [
        "Led the front end with ReactJS.",
        "Built the back end with Python Flask.",
        "Connected both through a REST API so car availability updates right away.",
      ],
      results: [
        { value: "2", label: "User roles", detail: "Customer and admin, each with its own view.", tone: "neutral" },
        { value: "Live", label: "Car availability", detail: "Updates right after each booking.", tone: "cobalt" },
        { value: "5", label: "Main features", detail: "Sign-up, login, booking, payment, and admin management.", tone: "emerald" },
      ],
    },
    technical: { dataset: "Application database for cars, bookings, users, and payments." },
    tools: ["ReactJS", "Python Flask", "REST API"],
    skills: ["Python", "GitHub"],
    image: "/projects/car-rental.jpeg",
    link: "https://github.com/MinhajulKhairi/Car-Rental",
    linkLabel: "View on GitHub",
  },

  {
    id: "epicbooks",
    group: "additional",
    categoryLabel: "Android App",
    date: "May 2024",
    role: "Full-stack Developer",
    title: "EpicBooks — Book Finder App",
    short: "An Android app for looking up books and reading details like the author, publisher, and reviews.",
    badges: [
      { text: "Android", tone: "cobalt" },
      { text: "Java", tone: "neutral" },
    ],
    overview: {
      problem: "Readers wanted a quick way to search for books and see their details on their phone.",
      approach: [
        "Built the app in Java with Android Studio.",
        "Connected it to an online book database using Retrofit.",
      ],
      results: [
        { value: "Android", label: "Platform", detail: "Native app built in Android Studio.", tone: "neutral" },
        { value: "Java", label: "Language", tone: "cobalt" },
        { value: "Online", label: "Live book data", detail: "Pulled from an online book database through an API.", tone: "emerald" },
      ],
    },
    technical: { dataset: "Online book database accessed through a REST API." },
    tools: ["Android Studio", "Java", "Retrofit"],
    skills: ["GitHub"],
    image: "/projects/epicbooks.png",
    link: "https://github.com/MinhajulKhairi/EpicBooks-Project",
    linkLabel: "View on GitHub",
  },
];


/* -------------------------------------------------------------------------- */
/* INDUSTRY CASE STUDY — BRI internship: offline BI dashboard prototype       */
/* General description only: no internal data, partner names, or figures.     */
/* -------------------------------------------------------------------------- */

const BRI_CASE = {
  title: "Developing an Offline BI Dashboard Prototype for Credit Card Product Monitoring",
  context:
    "The Card Product Management team monitors co-branded credit card programs through several spreadsheet-based reports. Monthly product metrics have to be reviewed across different dimensions, reporting periods, and targets, which opened room for a more structured and interactive way to monitor KPIs.",
  objective:
    "Develop an interactive dashboard prototype that consolidates product metrics in one place and gives a structured way to explore monthly trends, year-on-year performance, target achievement, and data consistency.",
  approach: [
    {
      title: "Spreadsheet processing",
      items: [
        "Excel and CSV upload, including several files at once",
        "Automatic parsing of monthly tables and dimensions",
        "Support for password-protected Excel files",
      ],
    },
    {
      title: "KPI monitoring",
      items: [
        "KPI cards with year-on-year comparison",
        "Filters by year, month, dimension, and card type",
        "Automatic insights against the previous year",
      ],
    },
    {
      title: "Analytical features",
      items: [
        "Monthly trends, annual and cumulative views",
        "Composition, Top N, and target-vs-actual gap analysis",
        "Derived indicators with configurable aggregation",
      ],
    },
    {
      title: "Data quality & privacy",
      items: [
        "Checks for missing months, text-stored numbers, and totals that don't add up",
        "Runs fully offline in the browser; outside connections blocked by a Content Security Policy",
        "Data kept only in the open tab and cleared automatically after inactivity",
      ],
    },
  ],
  sections: [
    ["Summary", "KPI cards, YoY, automatic insights"],
    ["Trends", "Up to 4 years, annual & cumulative"],
    ["Composition", "Breakdown by dimension, Top N"],
    ["Target vs Actual", "Achievement, gap, status"],
    ["Indicators", "Derived product KPIs"],
    ["Data Explorer", "Raw sheets, parsed tables, heatmap"],
    ["Data Quality", "Validation & consistency checks"],
    ["Settings", "Aggregation, data type, unit, display"],
  ],
  indicators: [
    ["Active ratio", "Active Card ÷ Live Card"],
    ["SV per active card", "SV ÷ Active Card"],
    ["Ticket size", "SV ÷ Transactions"],
    ["Transactions per active card", "Transactions ÷ Active Card"],
    ["NPL ratio", "NPL ÷ ENR"],
    ["Write-off ratio", "Write-off (YTD) ÷ ENR (position)"],
    ["CKPN coverage", "CKPN ÷ NPL"],
    ["Profit ÷ ENR", "Profit (YTD) ÷ ENR (position)"],
  ],
  rules: [
    "Flow metrics such as SV and transactions are summed year-to-date; stock metrics such as ENR and live cards use the latest position; ratios are averaged, never summed.",
    "Target status: ≥ 100% achieved, 90–99% close, below 90% under target.",
  ],
  deliverables: [
    "An interactive HTML/JavaScript dashboard prototype with eight analytical sections.",
    "KPI monitoring, historical comparison, and target achievement in a single interface.",
    "Configurable data processing and data quality review features.",
    "A reusable structure that can read any spreadsheet following the expected format.",
  ],
  tools: ["HTML", "CSS", "JavaScript", "SheetJS", "Chart.js", "Excel", "CSV", "KPI Design", "Data Quality"],
  status:
    "Built as an internship assignment and still at the prototype stage. It has not been deployed or adopted for operational use, so no reporting efficiency gains, user adoption, or business impact are claimed. No internal data, partner names, figures, screenshots, or documents are shown here.",
};

/* -------------------------------------------------------------------------- */
/* EXPERIENCE — synced with CV                                                */
/* -------------------------------------------------------------------------- */

const EXPERIENCE = [
  {
    role: "Assistant Data Analytics Intern — Card Product Management",
    org: "Bank Rakyat Indonesia (Persero) Tbk",
    place: "Jakarta, Indonesia",
    period: "Sep 2026 — Present",
    current: true,
    bullets: [
      "Reconciled 6.5M+ co-branded credit card point records (2022–2026) against partner invoices, processing the data month by month in Excel Power Query.",
      "Identified customers who were likely eligible for a Welcome Bonus but missing from partner reports, by cross-checking transaction, card, and SFTP data.",
      "Developed an offline HTML/JavaScript BI dashboard prototype with KPI summaries, year-on-year trends, target-vs-actual analysis, and data quality checks.",
      "Designed derived product indicators such as active card ratio, ticket size, and NPL ratio, each following its own aggregation rule.",
    ],
    tags: ["Excel Power Query", "Data Reconciliation", "HTML/JavaScript", "BI Dashboard", "Credit Card Analytics"],
  },
  {
    role: "AI Evaluation & Annotation (Freelance)",
    org: "T-Maxx International",
    place: "Beijing, China (Remote)",
    period: "May 2026 — Oct 2026",
    bullets: [
      "Created scoring guides (a 0–1 scale plus written criteria) to test how well AI chatbots handle math, follow instructions, and answer open-ended questions.",
      "Reviewed AI-generated images (text-to-image and image-to-image), ranking them with DCG scoring and flagging safety issues, broken shapes, and made-up details.",
    ],
    tags: ["LLM Evaluation", "Rubric Design", "DCG Scoring"],
  },
  {
    role: "IT Support Intern",
    org: "PT. Tiran Indonesia",
    place: "North Konawe, Indonesia",
    period: "Mar 2025 — Apr 2025",
    bullets: [
      "Wrote daily reports on system and network status for management, and worked with other teams to fix hardware and software problems.",
    ],
    tags: ["Reporting", "Troubleshooting"],
    certificate:
      "https://drive.google.com/file/d/1PrwLCB6zeG1Jon9LybuEJ71dUSJ-Gpkc/view?usp=sharing",
  },
];

/* -------------------------------------------------------------------------- */
/* TOOLKIT — synced with CV skills                                            */
/* -------------------------------------------------------------------------- */

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Data & Analysis",
    skills: ["Python", "SQL", "Excel (Power Query)", "Data Reconciliation", "Data Cleaning & EDA"],
  },
  {
    title: "Machine Learning & AI",
    skills: ["Machine Learning", "NLP", "Model Fine-Tuning", "Prompt Engineering", "LLM Evaluation"],
  },
  {
    title: "Visualization",
    skills: ["Power BI", "Streamlit", "HTML Dashboards"],
  },
  {
    title: "Tools",
    skills: ["Google Colab", "GitHub"],
  },
];

/* -------------------------------------------------------------------------- */
/* CREDENTIALS                                                                */
/* -------------------------------------------------------------------------- */

const COURSES = [
  "Deep Learning",
  "Machine Learning",
  "Business Intelligence",
  "Big Data",
  "Information Visualization",
  "Object-Oriented Programming",
  "Entrepreneurship",
];

const EVENTS = [
  {
    label: "Data Series 19.0 · Dibimbing (2026)",
    link: "https://drive.google.com/file/d/1VYBs_5hy1qjM3KyshnAmHCQpFdQ8pGXJ/view?usp=sharing",
  },
  {
    label: "FIND IT! 2024 · UGM (Data Analytics)",
    link: "https://drive.google.com/file/d/1gH0a2-KgGPA4qzdu3T8h3Vi9ndyWokOi/view?usp=sharing",
  },
  {
    label: "Gemastik XVII (ICT Scientific Paper, 2024)",
    link: "https://drive.google.com/file/d/1A3oMbSeDLHDcEm6wewKSv07Q0ZQLFrlp/view?usp=sharing",
  },
  {
    label: "SwitchFest UI/UX · 'Qerja' (2022)",
    link: "https://drive.google.com/file/d/1jqfwzoR91CIZneS40wMBDSaqts5xDZ6-/view?usp=sharing",
  },
];

/* -------------------------------------------------------------------------- */
/* PAGE                                                                       */
/* -------------------------------------------------------------------------- */

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />

      <main id="top" className="flex-1">
        {/* ================= HERO ================= */}
        <section className="relative">
          <div className="blob left-[-80px] top-24 h-72 w-72 bg-[#93C5FD]" />
          <div
            className="blob right-[-60px] top-56 h-64 w-64 bg-[#6EE7B7]"
            style={{ animationDelay: "-5s" }}
          />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-32 sm:px-6 sm:pb-24 sm:pt-40 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="space-y-6 lg:col-span-7">
              <Reveal>
                <div className="font-code inline-flex items-center gap-2 rounded-full border border-[#BFDBFE]/70 bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#1D4ED8]">
                  Data Analyst &amp; Applied Data Scientist
                </div>
              </Reveal>

              <Reveal delay={60}>
                <p className="text-lg font-medium text-[#475569]">
                  Hi, I&apos;m{" "}
                  <span className="font-semibold text-[#0F172A]">
                    Minhajul Yusri Khairi
                  </span>{" "}
                  👋
                </p>
                <h1 className="font-display mt-3 text-4xl font-extrabold leading-[1.06] text-[#0F172A] sm:text-5xl lg:text-[3.4rem]">
                  Helping teams make{" "}
                  <span className="bg-gradient-to-r from-[#1D4ED8] to-[#059669] bg-clip-text text-transparent">
                    better decisions with data.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-[17px]">
                  Information Systems graduate from Universitas
                  Hasanuddin, now a Data Analytics Intern in Card
                  Product Management at Bank Rakyat Indonesia. I use Excel,
                  Python, and SQL to turn business data into clear decisions, and
                  build machine learning models when they add real value.
                </p>
              </Reveal>

              <Reveal delay={180}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(29,78,216,0.25)] transition-colors hover:bg-[#1E40AF]"
                  >
                    See my projects <span className="font-code text-xs">↓</span>
                  </a>
                  <CopyEmailButton email={EMAIL} />
                  <div className="flex items-center gap-2 pl-1">
                    <a
                      href={GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#1D4ED8]"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200} className="lg:col-span-5">
              <HeroStats
                impact={[
                  {
                    label: "Credit card records reconciled at BRI",
                    sub: "Excel Power Query",
                    value: "6.5M+",
                    tone: "neutral",
                  },
                  {
                    label: "More profit from smarter retention",
                    sub: "Simulated · churn project",
                    value: "+47.5%",
                    tone: "emerald",
                  },
                  {
                    label: "Better at finding customers likely to spend less",
                    sub: "Spending-drop project",
                    value: "4.6×",
                    tone: "cobalt",
                  },
                ]}
                academic={[
                  {
                    label: "GPA, Bachelor of Computer",
                    sub: "Information Systems · Universitas Hasanuddin",
                    value: "3.90",
                    tone: "neutral",
                  },
                  {
                    label: "Thesis model score (F1)",
                    sub: "Indonesian review analysis",
                    value: "75.49%",
                    tone: "cobalt",
                  },
                  {
                    label: "Face detection score",
                    sub: "3,873 photos",
                    value: "0.995",
                    tone: "emerald",
                  },
                ]}
              />
            </Reveal>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section
          id="projects"
          className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <SectionLabel>Portfolio</SectionLabel>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Selected work
                </h2>
              </div>
            </div>
          </Reveal>

          <ProjectExplorer projects={PROJECTS} />
        </section>

        {/* ================= EXPERIENCE ================= */}
        <section
          id="experience"
          className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <Reveal>
            <div className="mb-10">
              <SectionLabel>Career</SectionLabel>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                Experience
              </h2>
            </div>
          </Reveal>

          <div className="relative space-y-6 border-l border-[#E5E7EB] pl-6 sm:pl-8">
            {EXPERIENCE.map((job, i) => (
              <Reveal key={job.role} delay={i * 80}>
                <div className="card card-hover relative rounded-3xl p-6 sm:p-7">
                  <span
                    className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full ring-4 ring-[#FAFAFA] sm:-left-[39px] ${
                      job.current ? "bg-[#1D4ED8]" : "bg-[#CBD5E1]"
                    }`}
                  />

                  <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
                        {job.role}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2.5 py-0.5 text-xs font-medium ${
                            job.current
                              ? "bg-[#EFF6FF] text-[#1D4ED8]"
                              : "border border-[#E5E7EB] bg-[#FAFAFA] text-[#475569]"
                          }`}
                        >
                          {job.org}
                        </span>
                        <span className="text-xs text-[#94A3B8]">{job.place}</span>
                      </div>
                    </div>
                    <span className="font-code self-start rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#475569]">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm leading-relaxed text-[#475569]">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${
                            job.current ? "bg-[#1D4ED8]" : "bg-[#94A3B8]"
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-1.5">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="font-code rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 text-[11px] text-[#475569]"
                      >
                        {t}
                      </span>
                    ))}
                    {job.certificate && (
                      <a
                        href={job.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-code rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-medium text-[#059669] hover:underline"
                      >
                        View certificate ↗
                      </a>
                    )}
                  </div>

                  {job.current && <BriCaseStudy />}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ================= TOOLKIT + CREDENTIALS ================= */}
        <section
          id="toolkit"
          className="mx-auto max-w-6xl border-t border-[#E5E7EB] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Toolkit */}
            <Reveal className="space-y-6 lg:col-span-6">
              <div>
                <SectionLabel>Skills</SectionLabel>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Toolkit
                </h2>
                <SkillHelper />
              </div>
              <SkillMatrix groups={SKILL_GROUPS} projects={PROJECTS} />
            </Reveal>

            {/* Credentials */}
            <Reveal delay={100} className="space-y-6 lg:col-span-6">
              <div id="credentials">
                <SectionLabel>Education &amp; Recognition</SectionLabel>
                <h2 className="font-display mt-1 text-3xl font-bold text-[#0F172A] sm:text-4xl">
                  Credentials
                </h2>
                <p className="font-code mt-1.5 text-xs text-[#475569]">
                  Degree, publication, certification &amp; competitions
                </p>
              </div>

              <div className="card divide-y divide-[#E5E7EB] overflow-hidden rounded-3xl">
                {/* Degree */}
                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        Bachelor of Computer
                      </h3>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        Information Systems · Universitas Hasanuddin · Aug 2022 — May 2026
                      </p>
                    </div>
                    <span className="font-code shrink-0 rounded-md bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#059669]">
                      GPA 3.90 / 4.00
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {COURSES.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] text-[#475569]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Publication */}
                <a
                  href="https://journal.ininnawaparaedu.com/healthsense/article/view/149"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 p-5 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      Published Paper (First Author) ↗
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                      A review of deep learning for medical image analysis in
                      Indonesia, in <em>HealthSense: Journal of Public Health
                      Perspective</em>
                    </p>
                  </div>
                  <span className="font-code shrink-0 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#475569]">
                    2024
                  </span>
                </a>

                {/* Certification */}
                <a
                  href="https://www.udemy.com/certificate/UC-b82146d1-a793-4bd3-a59b-5ab5e716a6d0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 p-5 transition-colors hover:bg-[#FAFAFA]"
                >
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                      Certification ↗
                    </h3>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      The Complete Machine Learning Course: From Zero to Expert
                    </p>
                  </div>
                  <span className="font-code shrink-0 rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#475569]">
                    Udemy · 2025
                  </span>
                </a>

                {/* Competitions & events */}
                <div className="space-y-2.5 p-5">
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Competitions &amp; Events
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {EVENTS.map((e) => (
                      <a
                        key={e.label}
                        href={e.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-code rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      >
                        {e.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ================= CONTACT / FOOTER ================= */}
      <footer id="contact" className="border-t border-[#E5E7EB] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFDF5] p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="space-y-2">
                  <SectionLabel>Contact</SectionLabel>
                  <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-4xl">
                    Let&apos;s connect.
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-[#475569]">
                    Open to full-time Data Analyst and Data Scientist roles.
                    The fastest way to reach me is by email.
                  </p>
                  <div className="font-code flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-[#475569] sm:text-sm">
                    <span>Jakarta, Indonesia</span>
                    <span className="text-[#CBD5E1]">·</span>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-[#1D4ED8]">
                      LinkedIn ↗
                    </a>
                    <span className="text-[#CBD5E1]">·</span>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-[#1D4ED8]">
                      GitHub ↗
                    </a>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <a
                    href={GMAIL_COMPOSE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md"
                  >
                    <GmailIcon className="h-5 w-6" />
                    <span className="font-code">{EMAIL}</span>
                    <span className="text-[#94A3B8]">↗</span>
                  </a>
                  <a
                    href={CV_PDF}
                    download
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#0F172A] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="font-code mt-8 flex flex-col items-center justify-between gap-2 text-xs text-[#94A3B8] sm:flex-row">
            <span>© {new Date().getFullYear()} Minhajul Yusri Khairi</span>
            <span>Built with Next.js</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-code text-xs font-medium uppercase tracking-wider text-[#1D4ED8]">
      {children}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* BRI CASE STUDY — collapsible inside the Experience card                    */
/* -------------------------------------------------------------------------- */

function CaseHeading({ n, children, tone = "cobalt" }: { n: string; children: React.ReactNode; tone?: "cobalt" | "emerald" | "muted" }) {
  const color = tone === "emerald" ? "text-[#059669]" : tone === "muted" ? "text-[#64748B]" : "text-[#1D4ED8]";
  return (
    <div className="flex items-center gap-2">
      <span className="font-display text-lg font-extrabold text-[#CBD5E1]">{n}</span>
      <h4 className={`font-code text-[11px] font-semibold uppercase tracking-wider ${color}`}>{children}</h4>
    </div>
  );
}

function BriCaseStudy() {
  return (
    <details
      id="internship"
      className="group mt-6 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] open:bg-white"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#F1F5F9] [&::-webkit-details-marker]:hidden">
        <span>
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#0F172A]">
              See the project: offline BI dashboard prototype
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
              Prototype
            </span>
          </span>
          <span className="mt-0.5 block text-xs text-[#64748B]">
            Context, approach, 8 dashboard sections, derived KPIs, and status · illustrative &amp; anonymized
          </span>
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#475569] transition-transform group-open:rotate-180">
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </summary>

      <div className="space-y-7 border-t border-[#E5E7EB] p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-[#0F172A] sm:text-xl">
          {BRI_CASE.title}
        </h3>

        {/* 01 + 02 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <CaseHeading n="01">Business context</CaseHeading>
            <p className="text-sm leading-relaxed text-[#475569]">{BRI_CASE.context}</p>
          </div>
          <div className="space-y-2">
            <CaseHeading n="02">Development objective</CaseHeading>
            <p className="text-sm leading-relaxed text-[#475569]">{BRI_CASE.objective}</p>
          </div>
        </div>

        {/* 03 approach */}
        <div className="space-y-3">
          <CaseHeading n="03">Development approach</CaseHeading>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BRI_CASE.approach.map((step, i) => (
              <div key={step.title} className="rounded-xl border border-[#E5E7EB] bg-white p-3.5">
                <div className="flex items-center gap-2">
                  <span className="font-code flex h-5 w-5 items-center justify-center rounded-full bg-[#EFF6FF] text-[10px] font-semibold text-[#1D4ED8]">
                    {i + 1}
                  </span>
                  <h5 className="text-[13px] font-bold text-[#0F172A]">{step.title}</h5>
                </div>
                <ul className="mt-2 space-y-1">
                  {step.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#475569]">
                      <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#94A3B8]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 04 sections + indicators */}
        <div className="space-y-3">
          <CaseHeading n="04" tone="emerald">Prototype deliverables</CaseHeading>
          <ul className="space-y-1.5">
            {BRI_CASE.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                {item}
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 gap-4 pt-2 lg:grid-cols-2">
            {/* Eight sections */}
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
              <div className="font-code mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                Eight dashboard sections
              </div>
              <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BRI_CASE.sections.map(([name, desc], i) => (
                  <li key={name} className="flex gap-2.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-2">
                    <span className="font-code text-[11px] font-semibold text-[#1D4ED8]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold text-[#0F172A]">{name}</span>
                      <span className="block text-[11px] text-[#64748B]">{desc}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Derived indicators */}
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
              <div className="font-code mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                Derived indicators &amp; business rules
              </div>
              <table className="w-full text-left text-xs">
                <tbody>
                  {BRI_CASE.indicators.map(([name, formula]) => (
                    <tr key={name} className="border-t border-[#E5E7EB] first:border-t-0">
                      <td className="py-1.5 pr-3 font-medium text-[#0F172A]">{name}</td>
                      <td className="font-code py-1.5 text-right text-[#475569]">{formula}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul className="mt-3 space-y-1.5 border-t border-[#E5E7EB] pt-3">
                {BRI_CASE.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-[11px] leading-relaxed text-[#475569]">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 05 tools */}
        <div className="space-y-2">
          <CaseHeading n="05">Tools &amp; technologies</CaseHeading>
          <div className="flex flex-wrap gap-1.5">
            {BRI_CASE.tools.map((t) => (
              <span
                key={t}
                className="font-code rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 text-[11px] text-[#475569]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* 06 status */}
        <div className="space-y-2 rounded-xl border border-dashed border-[#E5E7EB] bg-[#FAFAFA] p-4">
          <CaseHeading n="06" tone="muted">Project status &amp; limitations</CaseHeading>
          <p className="text-xs leading-relaxed text-[#64748B]">{BRI_CASE.status}</p>
        </div>
      </div>
    </details>
  );
}
