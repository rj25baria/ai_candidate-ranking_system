const candidatesData = [
  {
    "candidate_id": "CAND_0077337",
    "rank": "1",
    "score": "134.6400",
    "reasoning": "Staff Machine Learning Engineer with 7.0 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0079387",
    "rank": "2",
    "score": "124.0800",
    "reasoning": "Ai Engineer with 6.9 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0044883",
    "rank": "3",
    "score": "114.8400",
    "reasoning": "Ai Engineer with 6.3 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0018499",
    "rank": "4",
    "score": "112.2000",
    "reasoning": "Senior Machine Learning Engineer with 7.2 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0011687",
    "rank": "5",
    "score": "110.8800",
    "reasoning": "Senior Nlp Engineer with 7.8 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0064326",
    "rank": "6",
    "score": "109.5600",
    "reasoning": "Search Engineer with 7.6 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0005649",
    "rank": "7",
    "score": "105.6000",
    "reasoning": "Senior Data Scientist with 7.4 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0061265",
    "rank": "8",
    "score": "104.2800",
    "reasoning": "Recommendation Systems Engineer with 6.6 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0091534",
    "rank": "9",
    "score": "104.2800",
    "reasoning": "Ai Engineer with 16.6 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0007009",
    "rank": "10",
    "score": "103.4000",
    "reasoning": "Recommendation Systems Engineer with 7.9 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0041610",
    "rank": "11",
    "score": "103.4000",
    "reasoning": "Recommendation Systems Engineer with 6.7 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0046064",
    "rank": "12",
    "score": "103.4000",
    "reasoning": "Senior Nlp Engineer with 8.9 years of experience. Mentions key ML/ranking concepts (8 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0055905",
    "rank": "13",
    "score": "103.2000",
    "reasoning": "Senior Machine Learning Engineer with 8.1 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0053591",
    "rank": "14",
    "score": "102.9600",
    "reasoning": "Ai Engineer with 5.3 years of experience. Mentions key ML/ranking concepts (6 matches) in career history."
  },
  {
    "candidate_id": "CAND_0068811",
    "rank": "15",
    "score": "101.0000",
    "reasoning": "Applied Ml Engineer with 8.0 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0060054",
    "rank": "16",
    "score": "100.8000",
    "reasoning": "Ai Engineer with 6.4 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0088025",
    "rank": "17",
    "score": "100.3200",
    "reasoning": "Staff Machine Learning Engineer with 8.6 years of experience. Mentions key ML/ranking concepts (6 matches) in career history."
  },
  {
    "candidate_id": "CAND_0005260",
    "rank": "18",
    "score": "99.6000",
    "reasoning": "Senior Nlp Engineer with 5.2 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0046525",
    "rank": "19",
    "score": "98.4000",
    "reasoning": "Senior Machine Learning Engineer with 6.1 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0079064",
    "rank": "20",
    "score": "98.4000",
    "reasoning": "Senior Data Scientist with 5.2 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0030953",
    "rank": "21",
    "score": "98.0000",
    "reasoning": "Search Engineer with 7.8 years of experience. Mentions key ML/ranking concepts (7 matches) in career history."
  },
  {
    "candidate_id": "CAND_0052682",
    "rank": "22",
    "score": "97.6800",
    "reasoning": "Nlp Engineer with 6.6 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0083307",
    "rank": "23",
    "score": "96.8000",
    "reasoning": "Search Engineer with 7.8 years of experience. Mentions key ML/ranking concepts (7 matches) in career history."
  },
  {
    "candidate_id": "CAND_0000031",
    "rank": "24",
    "score": "96.0000",
    "reasoning": "Recommendation Systems Engineer with 6.0 years of experience. Mentions key ML/ranking concepts (4 matches) in career history."
  },
  {
    "candidate_id": "CAND_0051292",
    "rank": "25",
    "score": "95.7000",
    "reasoning": "Applied Ml Engineer with 5.2 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0068932",
    "rank": "26",
    "score": "95.0400",
    "reasoning": "Ml Engineer with 5.2 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0081846",
    "rank": "27",
    "score": "95.0000",
    "reasoning": "Lead Ai Engineer with 6.7 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0010685",
    "rank": "28",
    "score": "94.8000",
    "reasoning": "Nlp Engineer with 6.7 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0027691",
    "rank": "29",
    "score": "94.6000",
    "reasoning": "Nlp Engineer with 6.5 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0041669",
    "rank": "30",
    "score": "94.6000",
    "reasoning": "Recommendation Systems Engineer with 8.0 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0039754",
    "rank": "31",
    "score": "93.7200",
    "reasoning": "Senior Applied Scientist with 16.2 years of experience. Mentions key ML/ranking concepts (9 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0030031",
    "rank": "32",
    "score": "93.6000",
    "reasoning": "Ai Engineer with 5.7 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0017960",
    "rank": "33",
    "score": "93.5000",
    "reasoning": "Recommendation Systems Engineer with 7.7 years of experience. Mentions key ML/ranking concepts (6 matches) in career history."
  },
  {
    "candidate_id": "CAND_0044855",
    "rank": "34",
    "score": "93.0000",
    "reasoning": "Senior Data Scientist with 6.6 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0028793",
    "rank": "35",
    "score": "92.4000",
    "reasoning": "Search Engineer with 7.2 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0042029",
    "rank": "36",
    "score": "92.4000",
    "reasoning": "Senior Data Scientist with 6.5 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0057563",
    "rank": "37",
    "score": "92.4000",
    "reasoning": "Nlp Engineer with 6.8 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0098846",
    "rank": "38",
    "score": "92.4000",
    "reasoning": "Ai Engineer with 7.6 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0008295",
    "rank": "39",
    "score": "91.7400",
    "reasoning": "Ai Research Engineer with 6.5 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0008425",
    "rank": "40",
    "score": "91.3000",
    "reasoning": "Senior Nlp Engineer with 7.8 years of experience. Mentions key ML/ranking concepts (7 matches) in career history."
  },
  {
    "candidate_id": "CAND_0020877",
    "rank": "41",
    "score": "91.3000",
    "reasoning": "Applied Ml Engineer with 5.1 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0055992",
    "rank": "42",
    "score": "91.3000",
    "reasoning": "Ai Engineer with 16.9 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0062247",
    "rank": "43",
    "score": "91.3000",
    "reasoning": "Ai Engineer with 7.3 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0040887",
    "rank": "44",
    "score": "91.2000",
    "reasoning": "Machine Learning Engineer with 4.7 years of experience. Mentions key ML/ranking concepts (7 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0068351",
    "rank": "45",
    "score": "91.2000",
    "reasoning": "Lead Ai Engineer with 6.4 years of experience. Mentions key ML/ranking concepts (2 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0081686",
    "rank": "46",
    "score": "91.2000",
    "reasoning": "Search Engineer with 6.0 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0005538",
    "rank": "47",
    "score": "91.0800",
    "reasoning": "Senior Ai Engineer with 5.9 years of experience. Mentions key ML/ranking concepts (4 matches) in career history."
  },
  {
    "candidate_id": "CAND_0049771",
    "rank": "48",
    "score": "91.0800",
    "reasoning": "Ai Research Engineer with 5.0 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0007412",
    "rank": "49",
    "score": "91.0000",
    "reasoning": "Applied Ml Engineer with 7.4 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0080766",
    "rank": "50",
    "score": "91.0000",
    "reasoning": "Staff Machine Learning Engineer with 8.8 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0052328",
    "rank": "51",
    "score": "90.2000",
    "reasoning": "Recommendation Systems Engineer with 6.5 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0071974",
    "rank": "52",
    "score": "90.2000",
    "reasoning": "Senior Ai Engineer with 7.8 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0092255",
    "rank": "53",
    "score": "90.2000",
    "reasoning": "Ml Engineer with 5.2 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0074225",
    "rank": "54",
    "score": "89.7600",
    "reasoning": "Machine Learning Engineer with 4.3 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0093912",
    "rank": "55",
    "score": "89.1000",
    "reasoning": "Senior Data Scientist with 5.3 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0007052",
    "rank": "56",
    "score": "88.8000",
    "reasoning": "Ml Engineer with 6.5 years of experience. Mentions key ML/ranking concepts (3 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0019480",
    "rank": "57",
    "score": "88.4400",
    "reasoning": "Nlp Engineer with 2.8 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0078002",
    "rank": "58",
    "score": "88.4400",
    "reasoning": "Machine Learning Engineer with 6.3 years of experience. Mentions key ML/ranking concepts (4 matches) in career history."
  },
  {
    "candidate_id": "CAND_0006418",
    "rank": "59",
    "score": "87.1200",
    "reasoning": "Machine Learning Engineer with 5.7 years of experience. Mentions key ML/ranking concepts (3 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0094056",
    "rank": "60",
    "score": "87.1200",
    "reasoning": "Nlp Engineer with 5.9 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0012837",
    "rank": "61",
    "score": "86.4000",
    "reasoning": "Junior Ml Engineer with 6.4 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0043860",
    "rank": "62",
    "score": "85.8000",
    "reasoning": "Junior Ml Engineer with 6.1 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0048166",
    "rank": "63",
    "score": "85.8000",
    "reasoning": "Ml Engineer with 5.2 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0077285",
    "rank": "64",
    "score": "85.8000",
    "reasoning": "Recommendation Systems Engineer with 5.5 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0029367",
    "rank": "65",
    "score": "85.0000",
    "reasoning": "Senior Data Scientist with 5.7 years of experience. Mentions key ML/ranking concepts (7 matches) in career history."
  },
  {
    "candidate_id": "CAND_0050454",
    "rank": "66",
    "score": "85.0000",
    "reasoning": "Ai Engineer with 6.8 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0005509",
    "rank": "67",
    "score": "84.7000",
    "reasoning": "Data Scientist with 6.0 years of experience. Mentions key ML/ranking concepts (3 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0037000",
    "rank": "68",
    "score": "84.7000",
    "reasoning": "Search Engineer with 2.7 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0081852",
    "rank": "69",
    "score": "84.7000",
    "reasoning": "Senior Data Scientist with 5.9 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0024147",
    "rank": "70",
    "score": "84.4800",
    "reasoning": "Ml Engineer with 5.9 years of experience. Mentions key ML/ranking concepts (4 matches) in career history."
  },
  {
    "candidate_id": "CAND_0032527",
    "rank": "71",
    "score": "84.4800",
    "reasoning": "Junior Ml Engineer with 3.9 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0081053",
    "rank": "72",
    "score": "84.4800",
    "reasoning": "Nlp Engineer with 5.4 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0004402",
    "rank": "73",
    "score": "84.0000",
    "reasoning": "Ai Research Engineer with 6.0 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0065878",
    "rank": "74",
    "score": "84.0000",
    "reasoning": "Senior Data Scientist with 7.8 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0018722",
    "rank": "75",
    "score": "83.6000",
    "reasoning": "Recommendation Systems Engineer with 6.6 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0037566",
    "rank": "76",
    "score": "83.6000",
    "reasoning": "Machine Learning Engineer with 6.9 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0045141",
    "rank": "77",
    "score": "83.6000",
    "reasoning": "Data Scientist with 5.3 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0049538",
    "rank": "78",
    "score": "83.6000",
    "reasoning": "Applied Ml Engineer with 5.8 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0053695",
    "rank": "79",
    "score": "83.6000",
    "reasoning": "Recommendation Systems Engineer with 5.8 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0086151",
    "rank": "80",
    "score": "83.6000",
    "reasoning": "Recommendation Systems Engineer with 7.7 years of experience. Mentions key ML/ranking concepts (5 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0033179",
    "rank": "81",
    "score": "83.4000",
    "reasoning": "Ai Research Engineer with 6.9 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0072688",
    "rank": "82",
    "score": "82.8000",
    "reasoning": "Data Scientist with 6.9 years of experience. Mentions key ML/ranking concepts (3 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0075249",
    "rank": "83",
    "score": "82.8000",
    "reasoning": "Applied Ml Engineer with 6.2 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0042506",
    "rank": "84",
    "score": "82.5000",
    "reasoning": "Search Engineer with 4.2 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0070398",
    "rank": "85",
    "score": "82.5000",
    "reasoning": "Machine Learning Engineer with 7.2 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0088335",
    "rank": "86",
    "score": "82.5000",
    "reasoning": "Ai Research Engineer with 6.4 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0052431",
    "rank": "87",
    "score": "81.8400",
    "reasoning": "Ml Engineer with 5.3 years of experience. Mentions key ML/ranking concepts (3 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0096142",
    "rank": "88",
    "score": "81.8400",
    "reasoning": "Applied Ml Engineer with 5.0 years of experience. Mentions key ML/ranking concepts (3 matches) in career history."
  },
  {
    "candidate_id": "CAND_0015528",
    "rank": "89",
    "score": "81.4000",
    "reasoning": "Applied Ml Engineer with 7.4 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0066999",
    "rank": "90",
    "score": "81.4000",
    "reasoning": "Recommendation Systems Engineer with 5.9 years of experience. Mentions key ML/ranking concepts (3 matches) in career history. Short notice period. Location match."
  },
  {
    "candidate_id": "CAND_0069905",
    "rank": "91",
    "score": "81.0000",
    "reasoning": "Applied Ml Engineer with 6.6 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0010603",
    "rank": "92",
    "score": "80.5200",
    "reasoning": "Ml Engineer with 5.3 years of experience. Mentions key ML/ranking concepts (4 matches) in career history."
  },
  {
    "candidate_id": "CAND_0054123",
    "rank": "93",
    "score": "80.5200",
    "reasoning": "Applied Ml Engineer with 4.7 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0076482",
    "rank": "94",
    "score": "80.5200",
    "reasoning": "Ml Engineer with 6.6 years of experience. Mentions key ML/ranking concepts (2 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0083852",
    "rank": "95",
    "score": "80.5200",
    "reasoning": "Data Scientist with 6.0 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0002025",
    "rank": "96",
    "score": "80.3000",
    "reasoning": "Senior Ai Engineer with 5.9 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period."
  },
  {
    "candidate_id": "CAND_0075574",
    "rank": "97",
    "score": "80.0000",
    "reasoning": "Machine Learning Engineer with 5.7 years of experience. Mentions key ML/ranking concepts (5 matches) in career history."
  },
  {
    "candidate_id": "CAND_0013393",
    "rank": "98",
    "score": "79.5000",
    "reasoning": "Ml Engineer with 5.3 years of experience. Mentions key ML/ranking concepts (4 matches) in career history."
  },
  {
    "candidate_id": "CAND_0031593",
    "rank": "99",
    "score": "79.0000",
    "reasoning": "Search Engineer with 7.8 years of experience. Mentions key ML/ranking concepts (6 matches) in career history. Location match."
  },
  {
    "candidate_id": "CAND_0045250",
    "rank": "100",
    "score": "79.0000",
    "reasoning": "Applied Ml Engineer with 6.6 years of experience. Mentions key ML/ranking concepts (4 matches) in career history. Short notice period. Location match."
  }
];