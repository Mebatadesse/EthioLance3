import { useEffect, useState } from "react";

const KEY = "ethioLanceLanguage";

export const amharic = {
  Home: "መነሻ", "Find Jobs": "ሥራዎችን ፈልግ", "Find Freelancers": "ፍሪላንሰሮችን ፈልግ",
  Categories: "ምድቦች", About: "ስለ እኛ", Contact: "አግኙን", "Sign In": "ግባ", "Sign Up": "ተመዝገብ",
  Dashboard: "ዳሽቦርድ", Overview: "አጠቃላይ እይታ", "Post a Job": "ሥራ ይለጥፉ", "My Jobs": "ሥራዎቼ",
  Proposals: "የሥራ ማመልከቻዎች", "My Contracts": "ውሎቼ", Messages: "መልዕክቶች", Notifications: "ማሳወቂያዎች",
  "Payments & Transactions": "ክፍያዎች እና ግብይቶች", "My Profile": "የእኔ መገለጫ", Settings: "ቅንብሮች",
  Profile: "መገለጫ", Security: "ደህንነት", Privacy: "ግላዊነት", Appearance: "ገጽታ", "Danger Zone": "አደገኛ ክፍል",
  "ACCOUNT MANAGEMENT": "የመለያ አስተዳደር", "Manage your account, preferences and security.": "መለያዎን፣ ምርጫዎችዎን እና ደህንነትዎን ያስተዳድሩ።",
  "Settings menu": "የቅንብሮች ምናሌ", "Language": "ቋንቋ", "System language": "የስርዓት ቋንቋ",
  "Choose the language used across EthioLance.": "በEthioLance ውስጥ የሚጠቀሙትን ቋንቋ ይምረጡ።", English: "እንግሊዝኛ", Amharic: "አማርኛ",
  "Save changes": "ለውጦችን አስቀምጥ", "Save appearance": "ገጽታን አስቀምጥ", "Log out": "ውጣ",
  "Light mode": "ብርሃን ገጽታ", "Dark mode": "ጨለማ ገጽታ", "Choose how EthioLance looks on your device.": "EthioLance በመሣሪያዎ ላይ እንዴት እንደሚታይ ይምረጡ።",
  "WORKSPACE": "የሥራ ቦታ", "FINANCIAL": "የገንዘብ አስተዳደር", "MY ACCOUNT": "የእኔ መለያ",
  "Browse Jobs": "ሥራዎችን ቃኝ", "My Proposals": "የእኔ ማመልከቻዎች", "Earnings & Payments": "ገቢ እና ክፍያዎች", "Transaction History": "የግብይት ታሪክ",
  "Search...": "ፈልግ...", "Welcome back, ": "እንኳን ደህና መጡ፣ ", "Find work": "ሥራ ፈልግ", "PROFILE STRENGTH": "የመገለጫ ጥንካሬ",
  "Complete your profile to stand out": "ለመለየት መገለጫዎን ያጠናቅቁ", "Add your experience, skills, and work samples to help clients choose you.": "ደንበኞች እንዲመርጡዎት ልምድዎን፣ ችሎታዎን እና የሥራ ናሙናዎችዎን ያክሉ።",
  "Complete profile": "መገለጫን አጠናቅቅ", "Confirmed earnings": "የተረጋገጠ ገቢ", "View payment records": "የክፍያ መዝገቦችን ይመልከቱ",
  "Active projects": "ንቁ ፕሮጀክቶች", "Completed contracts": "የተጠናቀቁ ውሎች", "Client rating": "የደንበኛ ደረጃ", "Pending proposals": "በመጠባበቅ ላይ ያሉ ማመልከቻዎች",
  "No reviews yet": "ገና ግምገማ የለም", "Work and earnings": "ሥራ እና ገቢ", "View contracts": "ውሎችን ይመልከቱ", "Recent opportunities": "የቅርብ ጊዜ ዕድሎች",
  "Loading opportunities": "ዕድሎችን በመጫን ላይ", "No matching opportunities": "ተዛማጅ ዕድሎች አልተገኙም", "No open jobs right now": "አሁን ክፍት ሥራ የለም",
  "Browse jobs": "ሥራዎችን ቃኝ", "Try a different search term or browse all open jobs.": "ሌላ ቃል ይፈልጉ ወይም ሁሉንም ክፍት ሥራዎች ይመልከቱ።",
  "Check back soon or review your existing proposals.": "ቆይተው ይመለሱ ወይም ያሉዎትን ማመልከቻዎች ይመልከቱ።", "Awaiting payment": "ክፍያ በመጠባበቅ ላይ",
  "Payments are counted as received only after confirmation.": "ክፍያዎች ከተረጋገጡ በኋላ ብቻ እንደተቀበሉ ይቆጠራሉ።", "Quick actions": "ፈጣን እርምጃዎች",
  "Find your next project": "ቀጣይ ፕሮጀክትዎን ያግኙ", "Track submitted proposals": "የተላኩ ማመልከቻዎችን ይከታተሉ", "Show clients what you do": "ለደንበኞች ሥራዎን ያሳዩ",
  "My proposals": "የእኔ ማመልከቻዎች", "Open project": "ክፍት ፕሮጀክት", "Deadline": "የመጨረሻ ቀን", "Budget open": "በጀት ክፍት", "Work and earnings": "ሥራ እና ገቢ",
  "Dashboard data is temporarily unavailable.": "የዳሽቦርድ መረጃ ለጊዜው አይገኝም።", "Unable to load your dashboard.": "ዳሽቦርድዎን መጫን አልተቻለም።", "Try again": "እንደገና ይሞክሩ",
  "Review your available balance, earnings, withdrawals, and payment information.": "ያለዎትን ቀሪ ሂሳብ፣ ገቢ፣ ገንዘብ ማውጣት እና የክፍያ መረጃ ይመልከቱ።",
  "View your deposits, withdrawals, payments, and transaction records.": "ተቀማጭ፣ ገንዘብ ማውጣት፣ ክፍያዎች እና የግብይት መዝገቦችን ይመልከቱ።",
  "Browse Jobs": "ሥራዎችን ቃኝ", "Find your next project": "ቀጣይ ፕሮጀክትዎን ያግኙ", "Search projects, skills or clients...": "ፕሮጀክቶችን፣ ችሎታዎችን ወይም ደንበኞችን ይፈልጉ...",
  "All categories": "ሁሉም ምድቦች", "Newest": "አዲስ መጀመሪያ", "Highest budget": "ከፍተኛ በጀት", "Lowest budget": "ዝቅተኛ በጀት",
  "Finding opportunities": "ዕድሎችን በመፈለግ ላይ", "We're loading the latest available projects.": "የቅርብ ጊዜ ፕሮጀክቶችን በመጫን ላይ ነን።",
  "Unable to load projects": "ፕሮጀክቶችን መጫን አልተቻለም", "Posted by": "የለጠፈው", "No matching projects": "ተዛማጅ ፕሮጀክቶች አልተገኙም",
  "Project Information": "የፕሮጀክት መረጃ", "Project Details": "የፕሮጀክት ዝርዝር", "Required Skills": "የሚያስፈልጉ ችሎታዎች", "Project Attachments": "የፕሮጀክት አባሪዎች",
  "Category": "ምድብ", "Deadline": "የመጨረሻ ቀን", "Posted": "የተለጠፈበት", "FREELANCER APPLICATION": "የፍሪላንሰር ማመልከቻ",
  "Introduce yourself, explain your relevant experience, and describe how you would approach this project...": "ራስዎን ያስተዋውቁ፣ ተዛማጅ ልምድዎን ያብራሩ እና ይህን ፕሮጀክት እንዴት እንደሚያከናውኑ ይግለጹ...",
  "Your Proposed Bid (ETB)": "የሚያቀርቡት ዋጋ (ብር)", "Enter your price": "ዋጋዎን ያስገቡ", "PROPOSAL DETAILS": "የማመልከቻ ዝርዝሮች",
  "Your Applications": "የእርስዎ ማመልከቻዎች", "Search jobs or clients...": "ሥራዎችን ወይም ደንበኞችን ይፈልጉ...",
  "Loading proposals...": "ማመልከቻዎችን በመጫን ላይ...", "No proposals found": "ማመልከቻ አልተገኘም", "Your bid": "ያቀረቡት ዋጋ", "Delivery estimate": "የማድረሻ ጊዜ", "Submitted": "የተላከበት",
  "Your Cover Letter": "የማመልከቻ ደብዳቤዎ", "Client": "ደንበኛ", "Your Bid": "ያቀረቡት ዋጋ", "Delivery Time": "የማድረሻ ጊዜ", "Submission Date": "የላኩበት ቀን", "Status": "ሁኔታ",
  "Loading portfolio…": "ፖርትፎሊዮን በመጫን ላይ…", "Your portfolio is waiting": "ፖርትፎሊዮዎ ይጠብቃል", "Add your first project to show clients what you can do.": "ምን እንደሚችሉ ለደንበኞች ለማሳየት የመጀመሪያ ፕሮጀክትዎን ያክሉ።", "Add your first project": "የመጀመሪያ ፕሮጀክትዎን ያክሉ",
  "Add a portfolio project": "የፖርትፎሊዮ ፕሮጀክት ያክሉ", "Add the project title, description, technologies, URL, and file.": "የፕሮጀክቱን ርዕስ፣ መግለጫ፣ ቴክኖሎጂዎች፣ URL እና ፋይል ያክሉ።",
  "Project title": "የፕሮጀክት ርዕስ", "Project description": "የፕሮጀክት መግለጫ", "Technologies": "ቴክኖሎጂዎች", "Project file": "የፕሮጀክት ፋይል", "Project URL": "የፕሮጀክት URL",
  "Enter a brief but descriptive title.": "አጭር እና ገላጭ ርዕስ ያስገቡ።", "Add technologies used in this project": "በዚህ ፕሮጀክት የተጠቀሙባቸውን ቴክኖሎጂዎች ያክሉ።", "View project": "ፕሮጀክቱን ይመልከቱ",
  "Inbox": "የገቢ መልዕክቶች", "Your inbox is empty": "የገቢ መልዕክት ሳጥንዎ ባዶ ነው", "Conversations about your projects will appear here.": "ስለ ፕሮጀክቶችዎ የሚደረጉ ውይይቶች እዚህ ይታያሉ።", "View proposals": "ማመልከቻዎችን ይመልከቱ",
  "Keep communication here. Contact details and external links are restricted until a contract is active.": "ግንኙነትዎን እዚህ ያድርጉ። ውል እስኪነቃ ድረስ የእውቂያ መረጃና ውጫዊ አገናኞች የተገደቡ ናቸው።",
  "Start the conversation": "ውይይቱን ይጀምሩ", "Introduce yourself and talk through the project details.": "ራስዎን ያስተዋውቁ እና የፕሮጀክቱን ዝርዝር ይወያዩ።", "Write a message…": "መልዕክት ይጻፉ…", "Send": "ላክ", "Sending": "በመላክ ላይ", "Select a conversation": "ውይይት ይምረጡ", "Choose a conversation from your inbox to read and reply.": "ለማንበብና ለመመለስ ከገቢ መልዕክቶችዎ ውይይት ይምረጡ።",
};

export function getLanguage() {
  return localStorage.getItem(KEY) === "am" ? "am" : "en";
}

export function setLanguage(language) {
  localStorage.setItem(KEY, language === "am" ? "am" : "en");
  window.dispatchEvent(new Event("ethio-language-change"));
}

export function t(text, language = getLanguage()) {
  return language === "am" ? (amharic[text] || text) : text;
}

export function useLanguage() {
  const [language, setCurrentLanguage] = useState(getLanguage);
  useEffect(() => {
    const update = () => setCurrentLanguage(getLanguage());
    window.addEventListener("ethio-language-change", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("ethio-language-change", update);
      window.removeEventListener("storage", update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "am" ? "am" : "en";
  }, [language]);
  return language;
}
