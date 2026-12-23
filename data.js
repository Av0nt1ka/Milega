window.DATA = {
 "name": "Milega",
 "checked": "2026-12-23",
 "papers": {
  "aadhaar": {
   "n": "Aadhaar card",
   "where": "Any authorised Aadhaar enrolment centre.",
   "need": [],
   "tip": "Enrolment is free. Take original proof of identity and address.",
   "hint": "",
   "src": "https://uidai.gov.in/en/aadhaar-enrolment"
  },
  "mobile": {
   "n": "Mobile number linked to Aadhaar",
   "where": "An Aadhaar centre can add or change the number.",
   "need": [
    "aadhaar"
   ],
   "tip": "Without it, OTP steps fail.",
   "hint": "",
   "src": ""
  },
  "bank": {
   "n": "Bank or post office account",
   "where": "A bank branch or Bank Mitra outlet. Ask for a Jan Dhan account.",
   "need": [],
   "tip": "No minimum balance. Take Aadhaar, or another government ID with address proof.",
   "hint": "",
   "src": "https://pmjdy.gov.in/scheme"
  },
  "ration": {
   "n": "Ration card",
   "where": "Your state food department or local service centre.",
   "need": [
    "aadhaar"
   ],
   "tip": "Check every family member is listed.",
   "hint": "",
   "src": ""
  },
  "bpl": {
   "n": "BPL or priority ration card",
   "where": "Your state food department, Gram Panchayat or ward office.",
   "need": [
    "aadhaar",
    "income"
   ],
   "tip": "States decide who is counted, and lists can be slow to open.",
   "hint": "Shows the household is counted as poor",
   "src": ""
  },
  "income": {
   "n": "Income certificate",
   "where": "The revenue office (tahsildar) or your state's service centre.",
   "need": [
    "aadhaar"
   ],
   "tip": "In Karnataka, apply at a Nadakacheri with ID and a self-declaration of income.",
   "hint": "",
   "src": "https://acbellary.karnataka.gov.in/info-2/Nadakacheri+Service/All+types+of+Income+Certificate/en"
  },
  "death": {
   "n": "Death certificate",
   "where": "The local Registrar of births and deaths where the death happened.",
   "need": [],
   "tip": "Report within 21 days and there is no fee. Later is possible, but after one year it needs a magistrate's order.",
   "hint": "",
   "src": "https://dc.crsorgi.gov.in/assets/download/FAQ_of_CRS_Latest.pdf"
  },
  "age": {
   "n": "Proof of age",
   "where": "School records, birth certificate or passport.",
   "need": [],
   "tip": "Offices differ on what they accept. Ask first.",
   "hint": "Birth certificate, school record or similar",
   "src": ""
  },
  "land": {
   "n": "Land record in your name",
   "where": "The village accountant, revenue office or your state's land records site.",
   "need": [],
   "tip": "If it is still in the name of someone who has died, ask for a transfer (mutation) first. Take the death certificate.",
   "hint": "RTC, patta, khatauni or similar",
   "src": ""
  },
  "pan": {
   "n": "PAN card",
   "where": "Instant e-PAN on the income tax e-filing site.",
   "need": [
    "aadhaar",
    "mobile"
   ],
   "tip": "Free. It also asks for DigiLocker access.",
   "hint": "",
   "src": "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/instant-e-pan"
  },
  "udid": {
   "n": "Disability certificate or UDID card",
   "where": "Apply on swavlambancard.gov.in, then visit the chosen hospital for assessment.",
   "need": [
    "aadhaar"
   ],
   "tip": "Keep a photo, address proof and medical records ready.",
   "hint": "",
   "src": "https://depwd.gov.in/en/udid-scheme/"
  },
  "mcp": {
   "n": "Mother and child (MCP) card",
   "where": "Your Anganwadi centre, ASHA worker or nurse.",
   "need": [],
   "tip": "Register the pregnancy early.",
   "hint": "",
   "src": ""
  },
  "birth": {
   "n": "Child's birth certificate",
   "where": "The local Registrar, often through the hospital.",
   "need": [],
   "tip": "Report the birth within 21 days and there is no fee.",
   "hint": "Only once the baby is born",
   "src": "https://dc.crsorgi.gov.in/assets/download/FAQ_of_CRS_Latest.pdf"
  },
  "admit": {
   "n": "College admission letter",
   "where": "Your college, after you get a seat.",
   "need": [],
   "tip": "",
   "hint": "",
   "src": ""
  },
  "marks": {
   "n": "Mark sheets",
   "where": "Your school or exam board.",
   "need": [],
   "tip": "",
   "hint": "",
   "src": ""
  },
  "vend": {
   "n": "Vending certificate, ID or recommendation letter",
   "where": "Your urban local body or Town Vending Committee.",
   "need": [
    "aadhaar"
   ],
   "tip": "No certificate? Ask for a Letter of Recommendation.",
   "hint": "",
   "src": "https://pmsvanidhi.mohua.gov.in/Default/ViewFile/?id=Loan+Operations+Guidelines.pdf&path=MiscFiles"
  }
 },
 "schemes": [
  {
   "id": "family",
   "s": [
    "death"
   ],
   "n": "Family benefit after losing an earner",
   "o": "Pradhan Mantri Parivar Labh Yojana (was NFBS)",
   "get": "A one-time ₹20,000 to the household.",
   "docs": [
    "death",
    "bpl",
    "aadhaar",
    "bank",
    "age"
   ],
   "check": "For poor households. The main earner who died was aged 18 to 59.",
   "apply": "Gram Panchayat, ward office or tahsildar office.",
   "url": "https://nsap.dord.gov.in/",
   "src": [
    "https://www.pib.gov.in/PressNoteDetails.aspx?id=160529&NoteId=160529&ModuleId=3&reg=3&lang=1",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330727"
   ],
   "official": false,
   "gap": "",
   "ask": [
    {
     "k": "earner",
     "q": "Was the person who died the main earner, aged 18 to 59?",
     "ok": "y",
     "no": "It is for losing a main earner aged 18 to 59.",
     "how": "Their age is on their Aadhaar or death certificate."
    },
    {
     "k": "poor",
     "q": "Is your household counted as poor, for example with a BPL card?",
     "ok": "y",
     "no": "This one is for poor households.",
     "how": "Look at your ration card for BPL or priority, or ask at the Gram Panchayat or ward office."
    }
   ]
  },
  {
   "id": "widow",
   "s": [
    "death"
   ],
   "n": "Widow pension",
   "o": "Pradhan Mantri Vidhawa Pension Yojana",
   "get": "The central share is ₹300 a month from age 40, and ₹500 from 80. States may add more.",
   "docs": [
    "death",
    "bpl",
    "aadhaar",
    "bank",
    "age"
   ],
   "check": "For widows in poor households. Your state may have its own pension with different rules, so ask.",
   "apply": "Gram Panchayat, ward office or tahsildar office.",
   "url": "https://nsap.dord.gov.in/",
   "src": [
    "https://www.pib.gov.in/PressNoteDetails.aspx?id=160529&NoteId=160529&ModuleId=3&reg=3&lang=1",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330727"
   ],
   "official": false,
   "gap": "",
   "w": true,
   "min": 40,
   "ask": [
    {
     "k": "isw",
     "q": "Is the person applying a widow?",
     "ok": "y",
     "no": "This pension is for widows.",
     "how": "If you are unsure how your marriage is recorded, ask at the office."
    },
    {
     "k": "poor",
     "q": "Is your household counted as poor, for example with a BPL card?",
     "ok": "y",
     "no": "This one is for poor households.",
     "how": "Look at your ration card for BPL or priority, or ask at the Gram Panchayat or ward office."
    }
   ]
  },
  {
   "id": "pmjjby",
   "s": [
    "death"
   ],
   "n": "Life insurance they may have had",
   "o": "PM Jeevan Jyoti Bima Yojana",
   "get": "₹2 lakh to the person they named to receive it.",
   "docs": [
    "death",
    "aadhaar",
    "bank"
   ],
   "check": "Only if they were enrolled (joining age 18 to 50). Look in the passbook for a premium debit (₹436 for a full year, less if they joined late). A death from illness in the first 30 days of joining is not covered. Claim preferably within 30 days.",
   "apply": "The bank or post office where they had the account.",
   "url": "https://www.jansuraksha.gov.in/",
   "src": [
    "https://jansuraksha.gov.in/Files/PMJJBY/English/ClaimForm.pdf",
    "https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/FAQ.pdf",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254950"
   ],
   "official": true,
   "gap": "",
   "ask": [
    {
     "k": "jj_in",
     "q": "Were they enrolled? Look for a debit like ₹436 a year in the passbook.",
     "ok": "y",
     "no": "Without enrolment there is no cover.",
     "how": "Take the passbook to the bank and ask if they had Jeevan Jyoti Bima."
    },
    {
     "k": "jj_age",
     "q": "Did they join when they were between 18 and 50?",
     "ok": "y",
     "no": "People can join from 18 to 50.",
     "how": "The bank can tell you the joining date."
    },
    {
     "k": "jj_30",
     "q": "Did they die of an illness within 30 days of joining?",
     "ok": "n",
     "no": "Death from illness in the first 30 days is not covered.",
     "how": "Compare the joining date with the date of death. The bank has the first."
    }
   ],
   "must": "Claim preferably within 30 days."
  },
  {
   "id": "pmsby",
   "s": [
    "death",
    "disability"
   ],
   "n": "Accident insurance, for death or disability",
   "o": "PM Suraksha Bima Yojana",
   "get": "₹2 lakh for death or total disability, ₹1 lakh for partial disability.",
   "docs": [
    "aadhaar",
    "bank"
   ],
   "check": "Accidents only, not illness. People aged 18 to 70 can join. Look for a ₹20 yearly debit. Claim preferably within 30 days, with proof of the accident and of the death or disability.",
   "apply": "The bank or post office holding the account.",
   "url": "https://www.jansuraksha.gov.in/",
   "src": [
    "https://financialservices.gov.in/pradhan-mantri-suraksha-bima-yojana-pmsby",
    "https://jansuraksha.gov.in/Files/PMSBY/English/ClaimForm.pdf"
   ],
   "official": true,
   "gap": "",
   "ask": [
    {
     "k": "sb_acc",
     "q": "Was it caused by an accident, not an illness?",
     "ok": "y",
     "no": "It covers accidents only.",
     "how": "Keep the police or hospital papers and ask the bank."
    },
    {
     "k": "sb_in",
     "q": "Was there a ₹20 yearly debit from their account?",
     "ok": "y",
     "no": "Without enrolment there is no cover.",
     "how": "Take the passbook to the bank and ask."
    },
    {
     "k": "sb_age",
     "q": "Were they between 18 and 70?",
     "ok": "y",
     "no": "People aged 18 to 70 can join.",
     "how": "Check the age on Aadhaar."
    }
   ],
   "must": "Claim preferably within 30 days."
  },
  {
   "id": "pmkisan",
   "s": [
    "farm"
   ],
   "n": "₹6,000 a year for land-owning farmers",
   "o": "PM-KISAN",
   "get": "Three instalments of ₹2,000 a year.",
   "docs": [
    "aadhaar",
    "land",
    "bank",
    "mobile"
   ],
   "check": "Land must be in your name by 1 February 2019, or inherited later after a death. Not for income tax payers, many serving or retired government staff, and some other groups. One benefit per family. eKYC (an Aadhaar identity check) is compulsory.",
   "apply": "pmkisan.gov.in or a Common Service Centre. Helpline 155261.",
   "url": "https://pmkisan.gov.in/",
   "src": [
    "https://pmkisan.gov.in/",
    "https://fw.pmkisan.gov.in/Documents/FAQPMKISAN.pdf",
    "https://pmkisan.gov.in/Documents/RevisedFAQ.pdf"
   ],
   "official": true,
   "gap": "",
   "ask": [
    {
     "k": "pk_land",
     "q": "Is the land in your name from before 1 February 2019, or did you inherit it after a death?",
     "ok": "y",
     "no": "Land got after 1 February 2019 does not count, unless inherited after a death.",
     "how": "The date is on the land record or mutation entry."
    },
    {
     "k": "pk_tax",
     "q": "Did anyone in your family pay income tax in the last assessment year?",
     "ok": "n",
     "no": "Families with an income tax payer are left out.",
     "how": "Ask the earning members whether tax was actually paid."
    }
   ]
  },
  {
   "id": "pmfby",
   "s": [
    "farm"
   ],
   "n": "Crop insurance",
   "o": "PM Fasal Bima Yojana",
   "get": "Cover for insured crop loss. The most you pay is 2% (kharif), 1.5% (rabi) or 5% (commercial and horticulture) of the sum insured.",
   "docs": [
    "aadhaar",
    "bank",
    "land"
   ],
   "check": "You must enrol before the season's last date. For local damage or post-harvest loss to an insured crop, report within 72 hours on 14447.",
   "apply": "Your bank, a Common Service Centre or pmfby.gov.in.",
   "url": "https://pmfby.gov.in/",
   "src": [
    "https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf",
    "https://www.pmfby.gov.in/farmerClaim"
   ],
   "official": false,
   "gap": "If you farm someone else's land, ask what proof of tenancy your state accepts.",
   "ask": [
    {
     "k": "fb_in",
     "q": "Was this season's crop insured?",
     "ok": "y",
     "no": "There is no cover for this season. Enrol before the next last date.",
     "how": "Crop loans often include it. Ask your bank or call 14447."
    }
   ],
   "must": "Report local or after-harvest damage within 72 hours on 14447."
  },
  {
   "id": "gramg",
   "s": [
    "work"
   ],
   "n": "125 days of guaranteed rural work",
   "o": "VB-G RAM G, which replaced MGNREGA on 1 July 2026",
   "get": "125 days of unskilled wage work a year for a rural household. Work is due within 15 days of applying, or an allowance is owed.",
   "docs": [
    "aadhaar",
    "bank"
   ],
   "check": "Adults must be willing to do unskilled manual work. Verified MGNREGA job cards stay valid until new cards are issued.",
   "apply": "Your Gram Panchayat. Apply for work in writing and keep the receipt.",
   "url": "https://dord.gov.in/",
   "src": [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2259703",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2350162"
   ],
   "official": false,
   "gap": "",
   "area": "r",
   "min": 18,
   "ask": [
    {
     "k": "mg_work",
     "q": "Are the adults willing to do unskilled physical work?",
     "ok": "y",
     "no": "The work offered is unskilled manual work.",
     "how": "Ask at the Gram Panchayat what work is open."
    }
   ]
  },
  {
   "id": "svanidhi",
   "s": [
    "biz"
   ],
   "n": "Working capital for street vendors",
   "o": "PM SVANidhi",
   "get": "Loans of ₹15,000, then ₹25,000, then ₹50,000, without pledging anything.",
   "docs": [
    "aadhaar",
    "vend",
    "bank",
    "mobile"
   ],
   "check": "For vendors in towns, census towns and nearby areas. Each bigger loan follows full repayment of the last.",
   "apply": "pmsvanidhi.mohua.gov.in, a bank or your town body.",
   "url": "https://pmsvanidhi.mohua.gov.in/",
   "src": [
    "https://pmsvanidhi.mohua.gov.in/Default/ViewFile/?id=Loan+Operations+Guidelines.pdf&path=MiscFiles"
   ],
   "official": true,
   "gap": "",
   "ask": [
    {
     "k": "sv_v",
     "q": "Do you sell as a street vendor in or near a town?",
     "ok": "y",
     "no": "It is for street vendors in towns and nearby areas.",
     "how": "Ask your town body whether your spot counts."
    }
   ]
  },
  {
   "id": "vishwakarma",
   "s": [
    "biz"
   ],
   "n": "Help for traditional artisans",
   "o": "PM Vishwakarma",
   "get": "Training, a toolkit of up to ₹15,000, and low-interest loans.",
   "docs": [
    "aadhaar",
    "mobile",
    "bank",
    "ration"
   ],
   "check": "Only for 18 listed trades. One member per family. No similar government business loan in the last five years.",
   "apply": "A Common Service Centre.",
   "url": "https://pmvishwakarma.gov.in/",
   "src": [
    "https://pmvishwakarma.gov.in/Home/TradeNames",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310717"
   ],
   "official": false,
   "gap": "",
   "min": 18,
   "ask": [
    {
     "k": "vk_t",
     "q": "Is your work one of the 18 listed trades, such as carpenter, potter or tailor?",
     "ok": "y",
     "no": "Only the 18 listed trades count.",
     "how": "A Common Service Centre has the list."
    },
    {
     "k": "vk_fam",
     "q": "Is someone else in your family already in this scheme?",
     "ok": "n",
     "no": "Only one member per family can join.",
     "how": "Ask at home."
    },
    {
     "k": "vk_loan",
     "q": "Have you had a similar government business loan in the last five years?",
     "ok": "n",
     "no": "A similar loan in the last five years rules it out.",
     "how": "Your bank can tell you which scheme an old loan was under."
    }
   ]
  },
  {
   "id": "mudra",
   "s": [
    "biz"
   ],
   "n": "Small business loan without collateral",
   "o": "PM Mudra Yojana",
   "get": "Loans up to ₹10 lakh. Up to ₹20 lakh if you have repaid an earlier Tarun loan.",
   "docs": [
    "aadhaar",
    "pan",
    "bank"
   ],
   "check": "For non-farm businesses and allied work such as dairy or poultry. The lender decides.",
   "apply": "A bank, NBFC or microfinance lender.",
   "url": "https://www.mudra.org.in/",
   "src": [
    "https://www.financialservices.gov.in/pradhan-mantri-mudra-yojana-pmmy"
   ],
   "official": false,
   "gap": "",
   "ask": [
    {
     "k": "mu_f",
     "q": "Is the business something other than growing crops? Dairy and poultry count.",
     "ok": "y",
     "no": "It is not for crop farming.",
     "how": "Describe the work to the bank and ask."
    }
   ]
  },
  {
   "id": "vidyalaxmi",
   "s": [
    "study"
   ],
   "n": "Education loan with help on interest",
   "o": "PM Vidyalaxmi",
   "get": "A loan without pledging anything for listed colleges. With family income up to ₹8 lakh, 3% interest help on up to ₹10 lakh during the course and one year after.",
   "docs": [
    "aadhaar",
    "admit",
    "marks",
    "income",
    "bank",
    "pan"
   ],
   "check": "Your college must be on the scheme's list. The 3% help is limited to one lakh new students a year. Up to ₹4.5 lakh family income, some technical and professional students get full interest during the course and one year after.",
   "apply": "pmvidyalaxmi.co.in",
   "url": "https://pmvidyalaxmi.co.in/",
   "src": [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2290079",
    "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jul/doc2026729937501.pdf"
   ],
   "official": false,
   "gap": "",
   "ask": [
    {
     "k": "vl_c",
     "q": "Is your college on the scheme's list?",
     "ok": "y",
     "no": "Only listed colleges count.",
     "how": "Search your college on pmvidyalaxmi.co.in."
    }
   ]
  },
  {
   "id": "vayvandana",
   "s": [
    "health",
    "old"
   ],
   "n": "Free hospital cover for everyone 70 and above",
   "o": "Ayushman Vay Vandana card (AB PM-JAY)",
   "get": "₹5 lakh a year of hospital treatment, whatever your income. A shared top-up if your family is already covered.",
   "docs": [
    "aadhaar"
   ],
   "check": "Use a hospital that is part of the scheme. With CGHS cover you must choose one of the two, and you cannot switch back after moving to PM-JAY.",
   "apply": "The Ayushman app, beneficiary.nha.gov.in or an empanelled hospital.",
   "url": "https://beneficiary.nha.gov.in/",
   "src": [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2082288",
    "https://www.nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf"
   ],
   "official": true,
   "gap": "",
   "min": 70,
   "ask": [
    {
     "k": "vv_70",
     "q": "Is the person 70 or older?",
     "ok": "y",
     "no": "It starts at 70.",
     "how": "Check the age on Aadhaar."
    }
   ]
  },
  {
   "id": "pmjay",
   "s": [
    "health"
   ],
   "n": "Free hospital cover for eligible families",
   "o": "Ayushman Bharat PM-JAY",
   "get": "₹5 lakh a year per family.",
   "docs": [
    "aadhaar",
    "ration"
   ],
   "check": "Only entitled families. Search for your name first. Your state may have widened it.",
   "apply": "beneficiary.nha.gov.in or the help desk at a hospital in the scheme.",
   "url": "https://beneficiary.nha.gov.in/",
   "src": [
    "https://nha.gov.in/PM-JAY"
   ],
   "official": false,
   "gap": "",
   "ask": [
    {
     "k": "jy_in",
     "q": "Is your family on the PM-JAY list?",
     "ok": "y",
     "no": "Only listed families are covered. Ask whether your state has its own wider scheme.",
     "how": "Search your name on beneficiary.nha.gov.in or ask at a hospital help desk."
    }
   ]
  },
  {
   "id": "pmmvy",
   "s": [
    "baby"
   ],
   "n": "Maternity money",
   "o": "PM Matru Vandana Yojana",
   "get": "₹5,000 for the first child in two parts. ₹6,000 for a second child if she is a girl.",
   "docs": [
    "aadhaar",
    "mcp",
    "bank",
    "birth"
   ],
   "check": "You need one proof from the list: family income under ₹8 lakh, BPL card, SC or ST, 40% disability, e-Shram, MGNREGA job card, PM-KISAN or PM-JAY, among others. Not for regular government or PSU employees. For a second child, register during pregnancy.",
   "apply": "Your Anganwadi centre or pmmvy.wcd.gov.in.",
   "url": "https://pmmvy.wcd.gov.in/",
   "src": [
    "https://pmmvy.wcd.gov.in/Home/FrequentlyAskedQuestions",
    "https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana"
   ],
   "official": true,
   "gap": "",
   "w": true,
   "ask": [
    {
     "k": "mv_n",
     "q": "Is this her first or second child? A second counts only if it is a girl.",
     "ok": "y",
     "no": "It covers the first child, and a second child who is a girl.",
     "how": "Ask the Anganwadi worker. Register while still pregnant."
    },
    {
     "k": "mv_p",
     "q": "Does she have at least one proof: family income under ₹8 lakh, BPL card, SC or ST, e-Shram, MGNREGA job card, PM-KISAN or PM-JAY?",
     "ok": "y",
     "no": "She needs one eligibility proof. There are a few others, so ask the Anganwadi.",
     "how": "Your Anganwadi worker can check the full list."
    },
    {
     "k": "mv_g",
     "q": "Is she a regular government or PSU employee?",
     "ok": "n",
     "no": "Regular government and PSU employees are left out.",
     "how": "Check the appointment letter."
    }
   ],
   "must": "For a second child, register during pregnancy."
  },
  {
   "id": "oldage",
   "s": [
    "old"
   ],
   "n": "Old age pension",
   "o": "Pradhan Mantri Vridhavastha Pension Yojana",
   "get": "The central share is ₹200 a month from 60, and ₹500 from 80. States may add more.",
   "docs": [
    "age",
    "bpl",
    "aadhaar",
    "bank"
   ],
   "check": "For poor households. Your state may have wider rules.",
   "apply": "Gram Panchayat, ward office or tahsildar office.",
   "url": "https://nsap.dord.gov.in/",
   "src": [
    "https://www.pib.gov.in/PressNoteDetails.aspx?id=160529&NoteId=160529&ModuleId=3&reg=3&lang=1",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330727"
   ],
   "official": false,
   "gap": "",
   "min": 60,
   "ask": [
    {
     "k": "poor",
     "q": "Is your household counted as poor, for example with a BPL card?",
     "ok": "y",
     "no": "This one is for poor households.",
     "how": "Look at your ration card for BPL or priority, or ask at the Gram Panchayat or ward office."
    }
   ]
  },
  {
   "id": "divyang",
   "s": [
    "disability"
   ],
   "n": "Disability pension",
   "o": "PM Divyangjan Pension Yojana",
   "get": "The central share is ₹375 a month below 80, and ₹625 from 80. States may add more.",
   "docs": [
    "udid",
    "bpl",
    "aadhaar",
    "bank"
   ],
   "check": "Changed on 14 October 2026: 40% disability now counts (it was 80%), and there is no minimum age. Still for poor households. Offices may be catching up.",
   "apply": "Gram Panchayat, ward office or tahsildar office.",
   "url": "https://nsap.dord.gov.in/",
   "src": [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2326529",
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2330727"
   ],
   "official": false,
   "gap": "",
   "ask": [
    {
     "k": "dv_40",
     "q": "Is the disability 40% or more?",
     "ok": "y",
     "no": "It needs 40% disability.",
     "how": "The percentage is written on the disability certificate."
    },
    {
     "k": "poor",
     "q": "Is your household counted as poor, for example with a BPL card?",
     "ok": "y",
     "no": "This one is for poor households.",
     "how": "Look at your ration card for BPL or priority, or ask at the Gram Panchayat or ward office."
    }
   ]
  },
  {
   "id": "ujjwala",
   "s": [
    "home"
   ],
   "n": "A cooking gas connection",
   "o": "PM Ujjwala Yojana",
   "get": "An LPG connection in a woman's name.",
   "docs": [
    "aadhaar",
    "ration",
    "bank"
   ],
   "check": "A poor household with no LPG connection. You sign a deprivation declaration. Aadhaar of all adults on the ration card is needed.",
   "apply": "An LPG distributor or pmuy.gov.in.",
   "url": "https://www.pmuy.gov.in/",
   "src": [
    "https://www.pmuy.gov.in/ujjwala2.html",
    "https://www.pmuy.gov.in/faq.html"
   ],
   "official": true,
   "gap": "",
   "w": true,
   "min": 18,
   "ask": [
    {
     "k": "uj_has",
     "q": "Does the home already have an LPG connection?",
     "ok": "n",
     "no": "It is for homes without LPG.",
     "how": "Ask at home, or ask the local distributor."
    },
    {
     "k": "poor",
     "q": "Is your household counted as poor, for example with a BPL card?",
     "ok": "y",
     "no": "This one is for poor households.",
     "how": "Look at your ration card for BPL or priority, or ask at the Gram Panchayat or ward office."
    }
   ]
  },
  {
   "id": "pmayg",
   "s": [
    "home"
   ],
   "n": "Help building a house in a village",
   "o": "PM Awas Yojana (Gramin)",
   "get": "₹1.20 lakh in plains. ₹1.30 lakh in the North-East and hill states.",
   "docs": [
    "aadhaar",
    "bank"
   ],
   "check": "For homeless families or those in kutcha houses. Picked by survey and checked by the Gram Sabha, so ask to be surveyed.",
   "apply": "Gram Panchayat.",
   "url": "https://pmayg.nic.in/",
   "src": [
    "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2085246"
   ],
   "official": false,
   "gap": "",
   "area": "r",
   "ask": [
    {
     "k": "ag_k",
     "q": "Is the family homeless or living in a kutcha house?",
     "ok": "y",
     "no": "It is for homeless families and kutcha houses.",
     "how": "Ask the Gram Panchayat how your house is recorded."
    }
   ]
  },
  {
   "id": "pmayu",
   "s": [
    "home"
   ],
   "n": "Help with a home in a town or city",
   "o": "PM Awas Yojana (Urban) 2.0",
   "get": "Government help of up to ₹2.50 lakh, in different forms.",
   "docs": [
    "aadhaar",
    "bank",
    "income"
   ],
   "check": "Family income up to ₹9 lakh, and no pucca house in any family member's name anywhere in India. To build on your own plot, they also ask for land papers and an affidavit.",
   "apply": "pmaymis.gov.in or your town body.",
   "url": "https://pmaymis.gov.in/",
   "src": [
    "https://pmaymis.gov.in/pmaymis2_2024/PMAY-urban-2.html",
    "https://pmaymis.gov.in/PMAYMIS2_2024/faq.html"
   ],
   "official": false,
   "gap": "",
   "area": "u",
   "ask": [
    {
     "k": "au_inc",
     "q": "Is the family income ₹9 lakh a year or less?",
     "ok": "y",
     "no": "The income limit is ₹9 lakh.",
     "how": "An income certificate settles it."
    },
    {
     "k": "au_own",
     "q": "Does anyone in the family own a pucca house anywhere in India?",
     "ok": "n",
     "no": "A pucca house in any family member's name rules it out.",
     "how": "Ask every family member."
    }
   ]
  }
 ]
};
 