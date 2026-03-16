import fs from 'fs';

async function fetchLinks() {
  const url = 'https://especialaprendizadocatolico.lovable.app/assets/index-D8c5VMHp.js';
  const res = await fetch(url);
  const text = await res.text();
  
  // Try to find the array of pdfs with links
  const matches = text.match(/\{title:\s*"[^"]+",\s*desc:\s*"[^"]+"(?:,\s*link:\s*"([^"]+)")?\}/g);
  
  if (matches) {
    console.log("Matches found:");
    matches.forEach(m => console.log(m));
  } else {
    console.log("No specific array matches found, looking for all URLs...");
    
    // Look for any string that looks like a drive/pdf link
    const linkMatches = text.match(/https:\/\/drive\.google\.com\/[^\s"']+/g) || [];
    console.log("Drive links found:", new Set(linkMatches));
  }
}

fetchLinks();
