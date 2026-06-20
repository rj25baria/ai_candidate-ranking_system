document.addEventListener("DOMContentLoaded", () => {
    const listContainer = document.getElementById("candidate-list");

    if (typeof candidatesData !== 'undefined') {
        // candidatesData is loaded from data.js
        
        // Find max score for relative score bar calculation
        const maxScore = Math.max(...candidatesData.map(c => parseFloat(c.score)));

        candidatesData.forEach((candidate, index) => {
            const rank = parseInt(candidate.rank);
            const score = parseFloat(candidate.score);
            const scorePercent = (score / maxScore) * 100;
            const rankClass = rank <= 3 ? `rank-${rank}` : '';
            const animDelay = (index * 0.05) + "s"; // Staggered animation

            // Create row element
            const row = document.createElement("div");
            row.className = `candidate-row glass-panel ${rankClass}`;
            row.style.animationDelay = animDelay;

            // Row Inner HTML
            row.innerHTML = `
                <div class="candidate-row-header">
                    <div class="col-rank">
                        <div class="rank-badge">${rank}</div>
                    </div>
                    <div class="col-id">
                        <strong style="font-size: 1.1rem; letter-spacing: 0.5px;">${candidate.candidate_id}</strong>
                    </div>
                    <div class="col-score">
                        <div style="font-weight: 600; margin-bottom: 4px;">${score.toFixed(2)}</div>
                        <div class="score-bar-container">
                            <div class="score-bar" style="width: ${scorePercent}%"></div>
                        </div>
                    </div>
                    <div class="col-action">
                        <button class="expand-btn">View Match Details <span style="font-size: 1.2rem; vertical-align: middle;">+</span></button>
                    </div>
                </div>
                <div class="candidate-details">
                    <div class="reasoning-box">
                        <div class="reasoning-title">AI Matching Rationale</div>
                        <div class="reasoning-text">${candidate.reasoning}</div>
                    </div>
                </div>
            `;

            // Expand / Collapse Logic
            const header = row.querySelector('.candidate-row-header');
            const expandBtn = row.querySelector('.expand-btn');
            
            header.addEventListener('click', () => {
                const isExpanded = row.classList.contains('expanded');
                
                // Collapse all other rows
                document.querySelectorAll('.candidate-row').forEach(r => {
                    r.classList.remove('expanded');
                    r.querySelector('.expand-btn').innerHTML = 'View Match Details <span style="font-size: 1.2rem; vertical-align: middle;">+</span>';
                });

                // Toggle current row
                if (!isExpanded) {
                    row.classList.add('expanded');
                    expandBtn.innerHTML = 'Close Details <span style="font-size: 1.2rem; vertical-align: middle;">−</span>';
                }
            });

            listContainer.appendChild(row);
        });
    } else {
        listContainer.innerHTML = `<div style="text-align:center; padding: 2rem;">Error: Data could not be loaded.</div>`;
    }
});
