const express = require('express');
require('dotenv').config();
const cors = require('cors');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5001; // Use Render's port or fallback to 5001

app.use(cors());
app.use(express.json());

// Configure Multer for memory storage
const upload = multer({ storage: multer.memoryStorage() });

// Root route for health check
app.get('/', (req, res) => {
    res.json({ message: "Backend is running successfully!" });
});

// comprehensive skill dictionary for extraction
const SKILL_KEYWORDS = [
    "JavaScript", "TypeScript", "React", "Vue", "Angular", "Node.js", "Express", "NestJS",
    "Python", "Django", "Flask", "Java", "Spring", "C#", ".NET", "Go", "Rust", "PHP",
    "HTML", "CSS", "Tailwind", "Sass", "SQL", "NoSQL", "MongoDB", "PostgreSQL", "MySQL",
    "Redis", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Git", "CI/CD", "Agile", "Scrum",
    "UI/UX", "Figma", "Adobe XD", "Machine Learning", "AI", "Data Science", "Rest API", "GraphQL"
];

// Helper to extract skills from text
function extractSkills(text) {
    const extracted = new Set();
    const lowerText = text.toLowerCase();

    SKILL_KEYWORDS.forEach(skill => {
        if (lowerText.includes(skill.toLowerCase())) {
            extracted.add(skill);
        }
    });

    return Array.from(extracted);
}

// Helper to score a job based on skills and query
function calculateMatchScore(job, userSkills) {
    let score = 0;
    const jobContent = (job.title + " " + job.description + " " + job.tags.join(" ")).toLowerCase();

    // 1. Skill Match (High weight)
    userSkills.forEach(skill => {
        if (jobContent.includes(skill.toLowerCase())) {
            score += 10;
        }
    });

    // 2. Title Match (Very High weight)
    // Heuristic: If user is "Frontend Developer" (implied by skills like React/HTML), boost Frontend jobs
    const hasFrontend = userSkills.some(s => ["React", "Vue", "HTML", "CSS"].includes(s));
    const hasBackend = userSkills.some(s => ["Node.js", "Python", "Java", "SQL"].includes(s));

    if (hasFrontend && job.title.toLowerCase().includes("frontend")) score += 20;
    if (hasBackend && job.title.toLowerCase().includes("backend")) score += 20;
    if ((hasFrontend && hasBackend) && job.title.toLowerCase().includes("full stack")) score += 30;

    // 3. Remote bonus (optional simple heuristic)
    if (job.remote) score += 5;

    return Math.min(score, 100); // Cap at 100 effectively
}

app.post('/api/analyze-resume', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        // 1. Parse PDF
        console.log("Parsing PDF...");
        const pdfData = await pdfParse(req.file.buffer);
        const resumeText = pdfData.text;

        // 2. AI Extraction (Rule-based)
        console.log("Extracting skills...");
        const skills = extractSkills(resumeText);
        console.log("Extracted Skills:", skills);

        // 3. Fetch Jobs from Arbeitnow API
        console.log("Fetching jobs from Arbeitnow...");
        const jobResponse = await axios.get('https://www.arbeitnow.com/api/job-board-api');
        const rawJobs = jobResponse.data.data;

        // 4. Match and Score
        console.log("Matching jobs...");
        const matchedJobs = rawJobs.map(job => {
            const matchScore = calculateMatchScore(job, skills);

            // Normalize job object for frontend
            return {
                id: job.slug, // Use slug as ID
                title: job.title,
                company: job.company_name,
                location: job.location,
                remote: job.remote,
                type: job.remote ? "Remote" : "Onsite", // Simple logic as requested
                salary: "$80k - $120k", // Mock salary since API doesn't provide it
                tags: job.tags,
                url: job.url,
                description: job.description, // HTML content
                matchScore: matchScore,
                matchPercentage: Math.min(Math.round((matchScore / 50) * 100), 98) // Normalized percentage for UI (50 score = 100%)
            };
        })
            .filter(job => job.matchScore > 0) // Filter out zero matches if desired, or keep all
            .sort((a, b) => b.matchScore - a.matchScore) // Sort by highest score
            .slice(0, 50); // Top 50

        res.json({
            success: true,
            data: {
                skills: skills,
                jobs: matchedJobs
            }
        });

    } catch (error) {
        console.error("Error analyzing resume:", error);
        res.status(500).json({ error: "Internal server error during analysis" });
    }
});

app.get('/api/jobs', async (req, res) => {
    try {
        const response = await axios.get('https://www.arbeitnow.com/api/job-board-api');
        res.json(response.data);
    } catch (error) {
        console.error("Error fetching jobs:", error);
        res.status(500).json({ error: "Failed to fetch jobs" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
