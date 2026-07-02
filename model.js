/**
 * VeritasAI - Machine Learning & Natural Language Processing Core
 * Implements a client-side Naive Bayes Classifier and a multi-dimensional linguistic analyzer.
 */

// Common English stop words to exclude from ML vocabulary
const STOP_WORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "aren't", "as", "at",
  "be", "because", "been", "before", "being", "below", "between", "both", "but", "by",
  "can't", "cannot", "could", "couldn't", "did", "didn't", "do", "does", "doesn't", "doing", "don't", "down", "during",
  "each", "few", "for", "from", "further", "had", "hadn't", "has", "hasn't", "have", "haven't", "having", "he", "he'd",
  "he'll", "he's", "her", "here", "here's", "hers", "herself", "him", "himself", "his", "how", "how's", "i", "i'd",
  "i'll", "i'm", "i've", "if", "in", "into", "is", "isn't", "it", "it's", "its", "itself", "let's", "me", "more",
  "most", "mustn't", "my", "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought",
  "our", "ours", "ourselves", "out", "over", "own", "same", "shan't", "she", "she'd", "she'll", "she's", "should",
  "shouldn't", "so", "some", "such", "than", "that", "that's", "the", "their", "theirs", "them", "themselves", "then",
  "there", "there's", "these", "they", "they'd", "they'll", "they're", "they've", "this", "those", "through", "to",
  "too", "under", "until", "up", "very", "was", "wasn't", "we", "we'd", "we'll", "we're", "we've", "were", "weren't",
  "what", "what's", "when", "when's", "where", "where's", "which", "while", "who", "who's", "whom", "why", "why's",
  "with", "won't", "would", "wouldn't", "you", "you'd", "you'll", "you're", "you've", "your", "yours", "yourself",
  "yourselves"
]);

// Words commonly associated with sensationalism, clickbait, and opinionated false articles
const SENSATIONAL_WORDS = new Set([
  "shocking", "unbelievable", "miracle", "secret", "exposed", "furious", "banned", "hates", "stealing", "conspiracy",
  "alert", "warning", "critical", "insider", "whistleblower", "truth", "lies", "censor", "censorship", "hiding",
  "destroy", "destroys", "scandal", "propaganda", "revolution", "elite", "cabal", "corrupt", "illegal", "patriot",
  "patriots", "agenda", "fake", "hoax", "undeniable", "absolute", "guarded", "covert", "covertly", "brainwash",
  "brainwashed", "chemical", "chemicals", "chemtrail", "chemtrails", "5g", "radiation", "microchip", "tracking",
  "scam", "pharma", "trillion", "billionaire", "suppressed", "suppress", "curing", "cure", "outrage", "outrageous"
]);

// Personal pronouns indicating subjective or conversational voice
const PERSONAL_PRONOUNS = new Set([
  "i", "me", "my", "myself", "we", "us", "our", "ours", "ourselves", "you", "your", "yours", "yourself", "yourselves"
]);

/**
 * Normalizes and splits text into lowercase words.
 */
export function tokenize(text) {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^\w\s']/g, " ") // replace punctuation (except apostrophes) with spaces
    .split(/\s+/)
    .filter(word => word.length > 0);
}

/**
 * Extracts unigrams and bigrams from tokens, removing stop words for classification.
 */
export function extractFeatures(text) {
  const rawTokens = tokenize(text);
  const features = [];
  
  // Extract Unigrams (excluding stop words)
  rawTokens.forEach(token => {
    if (!STOP_WORDS.has(token) && token.length > 1) {
      features.push(token);
    }
  });

  // Extract Bigrams (retaining connecting words for structural phrases, e.g. "according to")
  for (let i = 0; i < rawTokens.length - 1; i++) {
    const bigram = `${rawTokens[i]} ${rawTokens[i+1]}`;
    features.push(bigram);
  }

  return features;
}

/**
 * Main Classifier and NLP Analysis Engine
 */
export class VeritasClassifier {
  constructor() {
    this.vocabulary = new Set();
    // Count tables for Naive Bayes
    this.wordCounts = {
      real: {},
      fake: {}
    };
    this.docCounts = {
      real: 0,
      fake: 0
    };
    this.totalWordCounts = {
      real: 0,
      fake: 0
    };
    
    // Smoothing parameter (Laplace smoothing)
    this.alpha = 1.0;
  }

  /**
   * Trains the classifier on a single document text with a label.
   */
  train(text, label) {
    if (label !== "real" && label !== "fake") return;
    
    const features = extractFeatures(text);
    this.docCounts[label]++;
    
    features.forEach(feature => {
      this.vocabulary.add(feature);
      
      this.wordCounts[label][feature] = (this.wordCounts[label][feature] || 0) + 1;
      this.totalWordCounts[label]++;
    });
  }

  /**
   * Batch trains on an array of articles.
   */
  trainBatch(dataset) {
    dataset.forEach(item => {
      this.train(item.text, item.label);
    });
  }

  /**
   * Resets the classifier to clean slate.
   */
  reset() {
    this.vocabulary.clear();
    this.wordCounts.real = {};
    this.wordCounts.fake = {};
    this.docCounts.real = 0;
    this.docCounts.fake = 0;
    this.totalWordCounts.real = 0;
    this.totalWordCounts.fake = 0;
  }

  /**
   * Predicts whether a text is real or fake.
   * Returns: { realProb: Number, fakeProb: Number, wordAttributions: Array }
   */
  predict(text) {
    const features = extractFeatures(text);
    const rawTokens = tokenize(text);
    
    // Prior probabilities
    const totalDocs = this.docCounts.real + this.docCounts.fake;
    if (totalDocs === 0) {
      return { realProb: 50, fakeProb: 50, wordAttributions: [] };
    }

    const priorRealLog = Math.log(this.docCounts.real / totalDocs);
    const priorFakeLog = Math.log(this.docCounts.fake / totalDocs);

    let realScoreLog = priorRealLog;
    let fakeScoreLog = priorFakeLog;

    // Vocab size for Laplace smoothing
    const vocabSize = this.vocabulary.size;
    const wordAttributions = [];

    // Map features to fast lookup
    const featureCounts = {};
    features.forEach(f => {
      featureCounts[f] = (featureCounts[f] || 0) + 1;
    });

    // Score calculation
    features.forEach(feature => {
      // Probability with Laplace smoothing: P(feature | label) = (count + alpha) / (total_count + alpha * vocabSize)
      const countReal = this.wordCounts.real[feature] || 0;
      const countFake = this.wordCounts.fake[feature] || 0;

      const pReal = (countReal + this.alpha) / (this.totalWordCounts.real + this.alpha * vocabSize);
      const pFake = (countFake + this.alpha) / (this.totalWordCounts.fake + this.alpha * vocabSize);

      realScoreLog += Math.log(pReal);
      fakeScoreLog += Math.log(pFake);
    });

    // To prevent floating point underflow, use the log-sum-exp trick or normalize directly
    // diff = realScoreLog - fakeScoreLog
    // P(real) = 1 / (1 + exp(-diff))
    const diff = realScoreLog - fakeScoreLog;
    const realProb = 1 / (1 + Math.exp(-diff));
    const fakeProb = 1 - realProb;

    // Calculate word attributions for the UI highlighting.
    // We check individual tokens and bigrams to see how strongly they pull the decision.
    const tokenSet = new Set(rawTokens);
    tokenSet.forEach(token => {
      // Skip stop words for highlights unless they are part of key phrases, but let's score them
      const countReal = this.wordCounts.real[token] || 0;
      const countFake = this.wordCounts.fake[token] || 0;

      if (countReal > 0 || countFake > 0) {
        const pReal = (countReal + this.alpha) / (this.totalWordCounts.real + this.alpha * vocabSize);
        const pFake = (countFake + this.alpha) / (this.totalWordCounts.fake + this.alpha * vocabSize);
        
        // Log ratio: positive values favor "real", negative values favor "fake"
        const logRatio = Math.log(pReal / pFake);
        
        // Weight score capped between -5 and 5
        let weight = Math.max(-5, Math.min(5, logRatio));
        
        // Boost if the token is explicitly in the sensational dictionary
        if (SENSATIONAL_WORDS.has(token)) {
          weight -= 1.5; // push towards fake
        }

        wordAttributions.push({
          token,
          weight: parseFloat(weight.toFixed(2))
        });
      }
    });

    // Also look at bigrams that are present in the text
    for (let i = 0; i < rawTokens.length - 1; i++) {
      const bigram = `${rawTokens[i]} ${rawTokens[i+1]}`;
      const countReal = this.wordCounts.real[bigram] || 0;
      const countFake = this.wordCounts.fake[bigram] || 0;

      if (countReal > 0 || countFake > 0) {
        const pReal = (countReal + this.alpha) / (this.totalWordCounts.real + this.alpha * vocabSize);
        const pFake = (countFake + this.alpha) / (this.totalWordCounts.fake + this.alpha * vocabSize);
        const logRatio = Math.log(pReal / pFake);
        const weight = Math.max(-5, Math.min(5, logRatio));

        wordAttributions.push({
          token: bigram,
          weight: parseFloat(weight.toFixed(2)),
          isBigram: true
        });
      }
    }

    return {
      realProb: Math.round(realProb * 100),
      fakeProb: Math.round(fakeProb * 100),
      wordAttributions
    };
  }

  /**
   * Gets the top weighted features for both classes.
   * Useful for showing the "Learned Vocabulary" in the training dashboard.
   */
  getTopFeatures(limit = 10) {
    const vocabSize = this.vocabulary.size;
    const featureWeights = [];

    this.vocabulary.forEach(feature => {
      const countReal = this.wordCounts.real[feature] || 0;
      const countFake = this.wordCounts.fake[feature] || 0;

      const pReal = (countReal + this.alpha) / (this.totalWordCounts.real + this.alpha * vocabSize);
      const pFake = (countFake + this.alpha) / (this.totalWordCounts.fake + this.alpha * vocabSize);
      const ratio = pReal / pFake;

      featureWeights.push({
        feature,
        countReal,
        countFake,
        ratio,
        logRatio: Math.log(ratio)
      });
    });

    // Sort by ratio: highest favors Real, lowest favors Fake
    const realLeaning = [...featureWeights]
      .filter(f => f.countReal > 0)
      .sort((a, b) => b.logRatio - a.logRatio)
      .slice(0, limit);

    const fakeLeaning = [...featureWeights]
      .filter(f => f.countFake > 0)
      .sort((a, b) => a.logRatio - b.logRatio)
      .slice(0, limit);

    return { realLeaning, fakeLeaning };
  }

  /**
   * Generates deep linguistic metrics from the text.
   * Returns: { sensationalism, density, subjectivity, readability, summaries: Object }
   */
  analyzeLinguisticMetrics(text) {
    if (!text || text.trim().length === 0) {
      return {
        sensationalism: 0,
        density: 0,
        subjectivity: 0,
        readabilityScore: 0,
        readabilityLabel: "N/A",
        wordCount: 0,
        sentenceCount: 0
      };
    }

    const tokens = tokenize(text);
    const wordCount = tokens.length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const sentenceCount = sentences.length || 1;

    // --- 1. SENSATIONALISM SCORE (0-100) ---
    // Metrics: ALL CAPS words ratio, exclamation frequency, match count of sensational words
    const allCapsCount = tokens.filter(word => {
      return word.length > 2 && word === word.toUpperCase() && isNaN(word);
    }).length;
    const allCapsRatio = wordCount > 0 ? (allCapsCount / wordCount) * 100 : 0;

    const exclamationCount = (text.match(/!/g) || []).length;
    const exclamationDensity = sentenceCount > 0 ? (exclamationCount / sentenceCount) * 100 : 0;

    let sensationalWordMatches = 0;
    tokens.forEach(t => {
      if (SENSATIONAL_WORDS.has(t)) {
        sensationalWordMatches++;
      }
    });
    const sensationalWordDensity = wordCount > 0 ? (sensationalWordMatches / wordCount) * 100 : 0;

    // Compile Sensationalism Score: weights (50% word dictionary, 30% exclamations, 20% all caps)
    let sensationalism = (sensationalWordDensity * 12) + (exclamationDensity * 15) + (allCapsRatio * 3);
    sensationalism = Math.min(100, Math.round(sensationalism));

    // --- 2. INFORMATION DENSITY SCORE (0-100) ---
    // Metrics: unique words ratio (lexical diversity), number/date references count, named entity approximations (capitalized words in mid-sentence)
    const uniqueWords = new Set(tokens).size;
    const lexicalDiversity = wordCount > 0 ? (uniqueWords / wordCount) * 100 : 0;

    // Numeric density (counting sequences of numbers)
    const numberMatches = (text.match(/\b\d+(?:\.\d+)?%?\b/g) || []).length;
    const numericDensity = wordCount > 0 ? (numberMatches / wordCount) * 100 : 0;

    // Named entity approximation: scan raw sentences for capitalized words that are not the first word of the sentence
    let properNounCount = 0;
    sentences.forEach(sentence => {
      const sentenceWords = sentence.trim().split(/\s+/).filter(w => w.length > 0);
      if (sentenceWords.length > 1) {
        // Skip first word, inspect subsequent ones
        for (let i = 1; i < sentenceWords.length; i++) {
          const rawWord = sentenceWords[i].replace(/[^\w]/g, "");
          if (rawWord.length > 1 && rawWord[0] === rawWord[0].toUpperCase() && rawWord[0] !== rawWord[0].toLowerCase()) {
            properNounCount++;
          }
        }
      }
    });
    const entityDensity = wordCount > 0 ? (properNounCount / wordCount) * 100 : 0;

    // Compile Information Density: weights (40% lexical diversity, 35% entities, 25% numbers)
    // Scale features so that standard text lies around 40-70.
    let density = (lexicalDiversity * 0.7) + (entityDensity * 2.5) + (numericDensity * 4.0);
    density = Math.max(10, Math.min(100, Math.round(density)));

    // --- 3. SUBJECTIVITY SCORE (0-100) ---
    // Metrics: personal pronouns density, matching sentiment tags
    let pronounCount = 0;
    tokens.forEach(t => {
      if (PERSONAL_PRONOUNS.has(t)) {
        pronounCount++;
      }
    });
    const pronounDensity = wordCount > 0 ? (pronounCount / wordCount) * 100 : 0;

    // Subjectivity compiles largely from pronoun density and emotional adjectives
    let subjectivity = (pronounDensity * 7.5) + (sensationalWordDensity * 4.0);
    subjectivity = Math.min(100, Math.round(subjectivity));

    // --- 4. READABILITY INDEX ---
    // Using Automated Readability Index (ARI) approximation:
    // ARI = 4.71 * (characters / words) + 0.5 * (words / sentences) - 21.43
    const characterCount = text.replace(/\s+/g, "").length;
    const avgWordLength = wordCount > 0 ? characterCount / wordCount : 0;
    const avgSentenceLength = sentenceCount > 0 ? wordCount / sentenceCount : 0;

    let readabilityScore = 4.71 * avgWordLength + 0.5 * avgSentenceLength - 21.43;
    readabilityScore = Math.max(1, Math.min(20, Math.round(readabilityScore)));

    let readabilityLabel = "Standard Editorial";
    if (readabilityScore > 14) {
      readabilityLabel = "Advanced / Academic";
    } else if (readabilityScore > 10) {
      readabilityLabel = "Analytical & Detailed";
    } else if (readabilityScore < 6) {
      readabilityLabel = "Direct & Conversational";
    }

    return {
      sensationalism,
      density,
      subjectivity,
      readabilityScore,
      readabilityLabel,
      wordCount,
      sentenceCount
    };
  }
}
