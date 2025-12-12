import { Article } from '../types';

export const parseArticleData = (rawData: string): Article[] => {
  const articles: Article[] = [];
  const lines = rawData.split('\n');
  let currentPeriod = "Unknown";
  
  // Regex to identify period headers (e.g., "1999 – 2007")
  const periodRegex = /^\d{4}\s–\s\d{4}$/;
  
  // Regex to extract citation parts.
  // Attempts to capture: Authors (Year). Title. Journal...
  // Fallback mechanisms are used if this strict regex fails.
  const citationRegex = /^(.+?)\s\((\d{4}[a-z]?)\)\.\s(.+?)\.\s(.+)$/;

  let idCounter = 1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Check if line is a period header
    if (periodRegex.test(line)) {
      currentPeriod = line;
      continue;
    }

    // Handle the specific "2023 – 2025" inferred section if the user didn't title it explicitly in raw data,
    // but based on prompt, the last section has new items.
    // However, in the constants file, I added the header manually to the string for easier parsing.
    
    const match = line.match(citationRegex);
    
    if (match) {
      articles.push({
        id: `art-${idCounter++}`,
        authors: match[1],
        year: match[2],
        title: match[3],
        journalData: match[4],
        period: currentPeriod,
        raw: line
      });
    } else {
      // Fallback parser for lines that might differ slightly in punctuation
      // Try to split by (Year)
      const yearMatch = line.match(/\((\d{4}[a-z]?)\)/);
      if (yearMatch && yearMatch.index) {
        const authors = line.substring(0, yearMatch.index).trim();
        const year = yearMatch[1];
        const rest = line.substring(yearMatch.index + yearMatch[0].length).trim(); // ". Title. Journal"
        
        // Remove leading dot
        const cleanRest = rest.startsWith('.') ? rest.substring(1).trim() : rest;
        
        // Try to split Title and Journal by first dot
        const firstDotIndex = cleanRest.indexOf('. ');
        let title = cleanRest;
        let journalData = "";
        
        if (firstDotIndex > -1) {
            title = cleanRest.substring(0, firstDotIndex);
            journalData = cleanRest.substring(firstDotIndex + 2);
        }

        articles.push({
          id: `art-${idCounter++}`,
          authors,
          year,
          title,
          journalData,
          period: currentPeriod,
          raw: line
        });
      }
    }
  }

  return articles;
};

export const getUniquePeriods = (articles: Article[]): string[] => {
  return Array.from(new Set(articles.map(a => a.period)));
};