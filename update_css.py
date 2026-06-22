import sys

with open(r'c:\Users\Admin\.gemini\antigravity\scratch\style.css', 'r', encoding='utf-8') as f:
    lines = f.readlines()

css_rules = """/* Bento Grid Achievements Section */
.bento-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    grid-auto-rows: 240px;
    gap: 24px;
}

@media (min-width: 900px) {
    .bento-grid {
        grid-template-columns: repeat(4, 1fr);
    }
    .bento-wide {
        grid-column: span 2;
    }
}

.bento-card {
    position: relative;
    background: var(--white);
    border-radius: 24px;
    padding: 32px;
    border: 1px solid rgba(0,0,0,0.04);
    box-shadow: 0 10px 40px rgba(0,0,0,0.03);
    overflow: hidden;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow: 0 20px 40px rgba(0,0,0,0.08);
}

.bento-content {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
}

.bento-badge {
    align-self: flex-start;
    padding: 6px 14px;
    background: var(--bg-light-alt);
    color: var(--primary-dark);
    font-size: 0.75rem;
    font-weight: 600;
    border-radius: 20px;
    margin-bottom: auto;
}

.bento-card h3 {
    font-family: var(--font-heading);
    font-size: 1.25rem;
    margin-top: 20px;
    margin-bottom: 8px;
    color: var(--text-main);
    line-height: 1.3;
}

.bento-wide h3 {
    font-size: 1.6rem;
}

.bento-card p {
    font-size: 0.9rem;
    color: var(--text-muted);
}

.bento-date {
    display: block;
    margin-top: 16px;
    font-size: 0.8rem;
    color: #999;
    font-weight: 500;
}

.bento-overlay {
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(255,255,255,0.85);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    z-index: 10;
    transition: opacity 0.4s ease;
}

.bento-card:hover .bento-overlay {
    opacity: 1;
}

.view-btn {
    padding: 12px 24px;
    background: var(--text-main);
    color: var(--white);
    border-radius: 20px;
    font-weight: 500;
    font-size: 0.9rem;
    transform: translateY(10px);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card:hover .view-btn {
    transform: translateY(0);
}
"""

new_content = "".join(lines[:612]) + css_rules + "".join(lines[702:])
with open(r'c:\Users\Admin\.gemini\antigravity\scratch\style.css', 'w', encoding='utf-8') as f:
    f.write(new_content)
