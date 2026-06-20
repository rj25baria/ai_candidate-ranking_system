import json
import csv
import sys

def is_honeypot(candidate):
    skills = candidate.get('skills', [])
    expert_zero_months = sum(1 for s in skills if s.get('proficiency') == 'expert' and s.get('duration_months', 1) == 0)
    if expert_zero_months >= 3:
        return True
    return False

def get_title_relevance(title):
    title = title.lower()
    irrelevant = ['marketing', 'accountant', 'sales', 'support', 'graphic', 'content', 'civil', 'operations', 'hr ', 'human resources']
    if any(k in title for k in irrelevant):
        if not any(k in title for k in ['engineering manager', 'product manager']):
            return -100
            
    highly_relevant = ['ai engineer', 'machine learning engineer', 'ml engineer', 'applied ml', 'search engineer', 'ranking engineer', 'recommendation', 'data scientist', 'nlp engineer']
    relevant = ['backend engineer', 'software engineer', 'sde', 'developer', 'programmer', 'architect', 'tech lead']
    
    if any(k in title for k in highly_relevant):
        return 10
    if any(k in title for k in relevant):
        return 5
        
    return 0

def generate_reasoning(candidate, yoe, title, loc_match, ai_keywords):
    reason = f"{title.title()} with {yoe:.1f} years of experience."
    if ai_keywords > 0:
        reason += f" Mentions key ML/ranking concepts ({ai_keywords} matches) in career history."
    else:
        reason += " Solid engineering background."
        
    signals = candidate.get('redrob_signals', {})
    if signals.get('notice_period_days', 90) <= 30:
        reason += " Short notice period."
    if loc_match:
        reason += " Location match."
        
    return reason[:200]

def score_candidate(candidate):
    if is_honeypot(candidate):
        return -999.0, "Honeypot trap"
        
    profile = candidate.get('profile', {})
    score = 0.0
    
    yoe = profile.get('years_of_experience', 0)
    if 5 <= yoe <= 9:
        score += 15
    elif 3 <= yoe < 5 or 9 < yoe <= 12:
        score += 5
        
    curr_title = profile.get('current_title', '')
    title_score = get_title_relevance(curr_title)
    if title_score < 0:
        return -999.0, "Irrelevant current role (Keyword stuffer)"
    score += title_score
    
    career = candidate.get('career_history', [])
    for role in career:
        score += get_title_relevance(role.get('title', '')) * 0.5
        
    jd_keywords = ['embedding', 'retrieval', 'ranking', 'hybrid search', 'python', 'ndcg', 'mrr', 'rag', 'recommendation', 'vector db', 'pinecone', 'weaviate', 'qdrant', 'milvus', 'sentence-transformers']
    
    career_text = " ".join([role.get('description', '').lower() for role in career])
    summary_text = profile.get('summary', '').lower()
    full_text = career_text + " " + summary_text
    
    keyword_hits = 0
    for kw in jd_keywords:
        if kw in full_text:
            keyword_hits += 1
            score += 5
            
    if 'langchain' in full_text and keyword_hits < 2:
        score -= 10
        
    loc = profile.get('location', '').lower()
    signals = candidate.get('redrob_signals', {})
    loc_match = False
    if any(city in loc for city in ['pune', 'noida', 'delhi', 'ncr']):
        score += 8
        loc_match = True
    elif any(city in loc for city in ['mumbai', 'hyderabad', 'bangalore']):
        score += 4
    elif signals.get('willing_to_relocate', False):
        score += 5
        loc_match = True
        
    notice = signals.get('notice_period_days', 90)
    if notice <= 30:
        score += 10
    elif notice <= 60:
        score += 5
        
    response_rate = signals.get('recruiter_response_rate', 0.5)
    github = signals.get('github_activity_score', -1)
    interview_rate = signals.get('interview_completion_rate', 0.5)
    
    multiplier = 1.0
    if response_rate < 0.2:
        multiplier *= 0.5
    elif response_rate > 0.8:
        multiplier *= 1.2
    if interview_rate < 0.5:
        multiplier *= 0.8
    if github > 50:
        multiplier *= 1.1
        
    skills = candidate.get('skills', [])
    ai_skills_count = 0
    for s in skills:
        s_name = s.get('name', '').lower()
        if any(kw in s_name for kw in jd_keywords):
            ai_skills_count += 1
            
    if title_score >= 0:
        score += ai_skills_count * 2
        
    final_score = score * multiplier
    reasoning = generate_reasoning(candidate, yoe, curr_title, loc_match, keyword_hits)
    
    return final_score, reasoning

def rank_candidates(candidates_file, output_file):
    scored_candidates = []
    with open(candidates_file, 'r', encoding='utf-8') as f:
        for line in f:
            if not line.strip():
                continue
            candidate = json.loads(line)
            cid = candidate['candidate_id']
            score, reasoning = score_candidate(candidate)
            score = round(score, 4)
            scored_candidates.append((cid, score, reasoning))
            
    scored_candidates.sort(key=lambda x: (-x[1], x[0]))
    top_100 = scored_candidates[:100]
    
    with open(output_file, 'w', encoding='utf-8', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['candidate_id', 'rank', 'score', 'reasoning'])
        for idx, (cid, score, reasoning) in enumerate(top_100):
            rank = idx + 1
            writer.writerow([cid, rank, f"{score:.4f}", reasoning])

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Rank candidates")
    parser.add_argument("--candidates", required=True, help="Path to candidates.jsonl")
    parser.add_argument("--out", required=True, help="Path to output submission.csv")
    args = parser.parse_args()
    rank_candidates(args.candidates, args.out)
    print(f"Successfully ranked candidates. Output saved to {args.out}")
