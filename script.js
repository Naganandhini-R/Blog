const articles = {
    1: {
        title: "The Future of Artificial Intelligence in Healthcare",
        date: "July 28, 2025",
        author: "Sarah Johnson",
        authorInitial: "SJ",
        tags: ["AI", "Healthcare", "Technology", "Innovation"],
        image: "images/healthcare.jpg",
        content: `
            <p>Artificial Intelligence is transforming healthcare at an unprecedented pace, offering revolutionary solutions that promise to improve patient outcomes, reduce costs, and enhance the overall quality of medical care. This technological revolution is not just a distant dream—it's happening now, with real-world applications already making significant impacts in hospitals and clinics worldwide.</p>

            <p>Machine learning algorithms are now capable of detecting diseases with accuracy rates that often surpass human specialists. For instance, AI systems can identify early-stage cancer in medical imaging with over 95% accuracy, catching tumors that might be missed by the human eye. These systems analyze thousands of images in seconds, providing instant feedback that can be crucial in time-sensitive medical situations.</p>

            <p>One of the most promising areas is predictive analytics in patient care. AI systems can analyze vast amounts of patient data—from electronic health records to real-time monitoring devices—to predict potential health crises before they occur. This proactive approach allows healthcare providers to intervene early, potentially saving lives and reducing the need for expensive emergency treatments.</p>

            <p>Robotic surgery represents another frontier where AI is making remarkable strides. AI-powered surgical robots can perform incredibly precise operations with minimal invasiveness, reducing recovery times and improving surgical outcomes. These systems combine the expertise of human surgeons with the precision and steadiness of robotic arms, creating a powerful synergy that benefits patients.</p>

            <p>Drug discovery, traditionally a process that takes decades and billions of dollars, is being accelerated through AI. Machine learning models can predict how different compounds will interact with human biology, identifying promising drug candidates much faster than traditional methods. This acceleration could bring life-saving medications to market years earlier than previously possible.</p>

            <p>However, the integration of AI in healthcare also presents challenges that must be carefully addressed. Privacy concerns, the need for regulatory frameworks, and ensuring that AI systems remain transparent and explainable are critical issues that the medical community continues to work on. The future of AI in healthcare is bright, but it requires thoughtful implementation and ongoing collaboration between technologists and medical professionals.</p>
        `
    },
    2: {
        title: "Quantum Computing: Breaking the Barriers",
        date: "July 25, 2025",
        author: "Michael Chen",
        authorInitial: "MC",
        tags: ["Quantum", "Computing", "Science", "Future Tech"],
        image: "images/quantum.jpg",
        content: `
            <p>Quantum computing represents one of the most significant technological leaps of our time, promising to solve complex problems that would take classical computers millions of years to process. This revolutionary technology harnesses the strange and counterintuitive principles of quantum mechanics to perform calculations in ways that fundamentally differ from traditional computing.</p>

            <p>At the heart of quantum computing lies the quantum bit, or "qubit." Unlike classical bits that exist in either a 0 or 1 state, qubits can exist in a superposition of both states simultaneously. This phenomenon, combined with quantum entanglement—where qubits become interconnected and instantly affect each other regardless of distance—allows quantum computers to process vast amounts of information in parallel.</p>

            <p>Recent breakthroughs have brought quantum computing closer to practical reality. Major technology companies have achieved "quantum supremacy" in specific tasks, demonstrating quantum computers' ability to solve certain problems exponentially faster than the world's most powerful supercomputers. These achievements mark critical milestones in the journey toward widespread quantum computing adoption.</p>

            <p>The applications of quantum computing are staggering in their potential impact. In cryptography, quantum computers could break current encryption methods while simultaneously enabling new, theoretically unbreakable quantum encryption techniques. This dual capability will necessitate a complete overhaul of how we secure digital information, from banking transactions to personal communications.</p>

            <p>Financial modeling represents another area where quantum computing could revolutionize operations. Portfolio optimization, risk analysis, and fraud detection could all be performed with unprecedented speed and accuracy. Banks and investment firms are already investing heavily in quantum research, recognizing its potential to provide significant competitive advantages.</p>

            <p>Climate modeling and weather prediction could also benefit enormously from quantum computing power. The complex, interconnected systems that drive climate patterns require immense computational resources to model accurately. Quantum computers could enable climate scientists to create far more detailed and accurate models, potentially leading to better predictions and more effective climate change mitigation strategies.</p>

            <p>Despite these exciting possibilities, quantum computing still faces significant challenges. Quantum systems are extremely fragile and require near-absolute zero temperatures to function properly. Quantum decoherence—the loss of quantum properties due to environmental interference—remains a major obstacle that researchers are working to overcome through better error correction and more stable qubit designs.</p>
        `
    },
    3: {
        title: "Sustainable Tech: Green Solutions for Tomorrow",
        date: "July 22, 2025",
        author: "Emma Rodriguez",
        authorInitial: "ER",
        tags: ["Sustainability", "Green Tech", "Environment", "Innovation"],
        image: "images/sustainable.jpg",
        content: `
            <p>The technology industry, once criticized for its environmental impact, is now leading the charge toward a more sustainable future. Companies worldwide are recognizing that environmental responsibility isn't just good for the planet—it's essential for long-term business success and meeting the demands of increasingly eco-conscious consumers.</p>

            <p>Data centers, which consume approximately 1% of global electricity, are undergoing a green transformation. Major tech companies are transitioning to renewable energy sources, with some achieving 100% renewable energy for their operations. Advanced cooling systems, more efficient processors, and innovative server designs are dramatically reducing energy consumption while maintaining performance.</p>

            <p>The concept of circular economy is being embraced throughout the tech industry. Companies are designing products with end-of-life considerations from the beginning, ensuring that components can be easily recycled or repurposed. This approach reduces waste and creates new business opportunities in the refurbishment and recycling sectors.</p>

            <p>Biodegradable electronics represent one of the most exciting frontiers in sustainable technology. Researchers are developing electronic components made from organic materials that can safely decompose when their useful life ends. These innovations could dramatically reduce electronic waste, one of the fastest-growing waste streams globally.</p>

            <p>Smart city technologies are enabling more efficient resource use on a massive scale. IoT sensors optimize energy consumption in buildings, AI-powered traffic management reduces emissions from transportation, and smart grids better integrate renewable energy sources. These technologies demonstrate how digital innovation can directly contribute to environmental sustainability.</p>

            <p>The rise of remote work technology has also had unexpected environmental benefits. Video conferencing, cloud collaboration tools, and digital document management have reduced the need for business travel and physical office space, leading to significant reductions in carbon emissions. This shift has proven that many business activities can be conducted more sustainably without sacrificing productivity.</p>

            <p>Looking ahead, emerging technologies like carbon capture and storage systems, advanced battery technologies for renewable energy storage, and precision agriculture powered by AI and IoT are all contributing to a more sustainable future. The tech industry's commitment to sustainability is not just changing how technology companies operate—it's providing tools and solutions that enable sustainability across all sectors of the economy.</p>
        `
    }
};

function showArticle(articleId) {
    const article = articles[articleId];
    const articlePage = document.getElementById('article-page');
    const contentDiv = document.getElementById('article-content');

    // Create tags HTML
    const tagsHTML = article.tags.map(tag => `<a href="#" class="tag">${tag}</a>`).join('');

    contentDiv.innerHTML = `
        <div class="article-hero">
            <img src="${article.image}" alt="${article.title}" class="article-hero-image">
            <div class="article-hero-overlay">
                <h1>${article.title}</h1>
                <div class="article-hero-meta">
                    <div class="author-info">
                        <div class="author-avatar">${article.authorInitial}</div>
                        <span>By ${article.author}</span>
                    </div>
                    <span>${article.date}</span>
                </div>
            </div>
        </div>
        
        <div class="article-tags">
            ${tagsHTML}
        </div>
        
        <div class="article-content">
            ${article.content}
        </div>
    `;

    // Show the article page
    articlePage.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closePage() {
    const articlePage = document.getElementById('article-page');
    
    // Hide immediately
    articlePage.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}



function showHome() {
    closePage();
}

// Add click event listeners to article cards
document.addEventListener('DOMContentLoaded', function() {
    const articleCards = document.querySelectorAll('.article-card');
    
    articleCards.forEach(card => {
        card.addEventListener('click', function() {
            const articleId = this.getAttribute('data-article');
            showArticle(articleId);
        });
    });

    // Add smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Smooth scroll behavior for navigation (placeholder)
        });
    });
});