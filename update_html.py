import sys

with open(r'c:\Users\Admin\.gemini\antigravity\scratch\index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

replacement = """    <!-- Achievements & Certifications Section -->
    <section id="achievements" class="achievements section-padding">
        <div class="section-header fade-in">
            <h2>Achievements & <span class="text-tan">Certifications</span></h2>
            <div class="line mx-auto"></div>
        </div>

        <div class="bento-grid">
            
            <!-- Award (Wide) -->
            <div class="bento-card bento-wide fade-in-up" onclick="openModal('./assest/image 10.png')">
                <div class="bento-content">
                    <div class="bento-badge" style="background: rgba(184, 154, 126, 0.15); color: var(--primary-dark);"><i class="fa-solid fa-trophy"></i> Excellence Award</div>
                    <h3>Placement Training Excellence Award</h3>
                    <p>Recognized for outstanding performance, problem-solving abilities, and dedication during placement training activities.</p>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Hackathon (Wide) -->
            <div class="bento-card bento-wide fade-in-up delay-1" onclick="openModal('./assest/image 2.png')">
                <div class="bento-content">
                    <div class="bento-badge" style="background: rgba(66, 133, 244, 0.1); color: #4285F4;"><i class="fa-solid fa-code"></i> Hackathon Finalist</div>
                    <h3>TechSprint VIBE X 1.0</h3>
                    <p>Top 10 Finalist at Google Developer Group Hackathon.</p>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Certification -->
            <div class="bento-card fade-in-up" onclick="openModal('./assest/image 1.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-brands fa-linkedin"></i> Design</div>
                    <h3>Learning Graphic Design</h3>
                    <p>LinkedIn Learning</p>
                    <span class="bento-date">Mar 2026</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Internship -->
            <div class="bento-card fade-in-up delay-1" onclick="openModal('./assest/image 3.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-microchip"></i> Internship</div>
                    <h3>VLSI Internship</h3>
                    <p>EDU TANTR</p>
                    <span class="bento-date">Aug - Nov 2025</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Juniper Network -->
            <div class="bento-card fade-in-up delay-2" onclick="openModal('./assest/image 4.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-network-wired"></i> Networking</div>
                    <h3>JNCAA-Junos Associate</h3>
                    <p>Juniper Networks / PIF</p>
                    <span class="bento-date">2025</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Embedded -->
            <div class="bento-card fade-in-up" onclick="openModal('./assest/image 5.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-microchip"></i> Embedded</div>
                    <h3>Embedded System Developer</h3>
                    <p>AICTE / Microchip</p>
                    <span class="bento-date">Jan - Mar 2025</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Juniper Attendance -->
            <div class="bento-card fade-in-up delay-1" onclick="openModal('./assest/image 6.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-network-wired"></i> Seminar</div>
                    <h3>JNCIA-Junos Attendance</h3>
                    <p>Juniper Education Services</p>
                    <span class="bento-date">Apr 2025</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- PCB -->
            <div class="bento-card fade-in-up delay-2" onclick="openModal('./assest/image 7.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-layer-group"></i> Hardware</div>
                    <h3>PCB Design & Fabrication</h3>
                    <p>Enthu Technology Solutions</p>
                    <span class="bento-date">Jun - Jul 2025</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- Tech Summit -->
            <div class="bento-card fade-in-up" onclick="openModal('./assest/image 8.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-lightbulb"></i> Summit</div>
                    <h3>India Tech Summit</h3>
                    <p>Innovate 2026 Hackathon</p>
                    <span class="bento-date">Mar 2026</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

            <!-- TCS iON -->
            <div class="bento-card fade-in-up delay-1" onclick="openModal('./assest/image 9.png')">
                <div class="bento-content">
                    <div class="bento-badge"><i class="fa-solid fa-briefcase"></i> Career</div>
                    <h3>TCS iON Career Edge</h3>
                    <p>TATA Consultancy Services</p>
                    <span class="bento-date">Jan 2026</span>
                </div>
                <div class="bento-overlay">
                    <span class="view-btn">View Certificate</span>
                </div>
            </div>

        </div>
    </section>
"""

new_content = "".join(lines[:274]) + replacement + "".join(lines[426:])
with open(r'c:\Users\Admin\.gemini\antigravity\scratch\index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)
