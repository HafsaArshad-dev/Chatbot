document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById("chat-box");
    const messageInput = document.getElementById("message");
    const sendButton = document.getElementById("send");

    let userRole = null;

    const responses = {
        "default": "I'm sorry, I don't understand. Could you please rephrase your question? I can help with questions about our mission, programs, our team, or how to get involved. What else may I help you with today?",
        "greeting": "Hello, and welcome to Manzl’s virtual assistant. I am here to help you with any questions about our mission, programs, impact, team, ways to get involved, or how to contact us. To better assist you, may I ask if you are a student exploring opportunities, a professional interested in mentoring, a supporter looking to donate, or a general visitor?",
        "role_prompt": {
            "student": "Thank you for letting me know. We have several programs designed to help students like you succeed. Would you like to explore our programs, learn about our mission, or ask something else?",
            "mentor": "Thank you for your interest in mentoring. Our mentors are crucial to our mission. Would you like to learn about the responsibilities and rewards of mentoring, or how to sign up?",
            "donor": "Thank you for considering a donation. Your support empowers students and changes lives. Would you like to know more about our impact, how we use donations, or see our GoFundMe page?",
            "visitor": "Welcome! I'm here to answer any questions you have about Manzl.org. Feel free to ask me about our mission, programs, or our team. What would you like to know first?"
        },
        "mission": `Manzl is a non-profit organization founded in 2020 by three Pakistani-Canadian individuals, dedicated to empowering underserved students in Pakistan by bridging the educational divide between Urdu-medium public schools and English-medium institutions. Our mission is to ensure equal access to quality education, professional development, and mentorship.<br><br>From an initial cohort of just 40 students, we have grown to serve over 500 mentees, supported by a network of more than 300 volunteer mentors. We envision becoming a leading educational resource in Pakistan—and potentially globally—through scalable, innovative programs.<br><br>Would you like to explore our mission in more depth or hear about the measurable results we’ve achieved?`,
        "programs": {
            "overview": "We offer three core mentorship programs and a series of Industry Talks. Each is designed to support students at different stages of their academic and professional journey. Our main programs are: <br>1. English Communication Program <br>2. Career Exploration Program <br>3. Career Preparation Program <br><br>Would you like assistance in identifying which program suits your stage best or details on how to enroll?",
            "english": "<strong>English Communication Program:</strong><br><strong>Objective:</strong> Develop conversational fluency and confidence.<br><strong>Duration:</strong> 11 weeks.<br><strong>Audience:</strong> First- and second-year university students.<br><strong>Focus areas:</strong> Practical topics such as society, economy, health, and technology. You can find more details on our <a href='https://www.manzl.org/what-we-do/' target='_blank'>What We Do</a> page. What else may I help you with today?",
            "exploration": "<strong>Career Exploration Program:</strong><br><strong>Objective:</strong> Help students explore career interests and build foundational professional tools.<br><strong>Duration:</strong> 12 weeks.<br><strong>Audience:</strong> Third- and fourth-year university students.<br><strong>Includes:</strong> Creating resumes, LinkedIn profiles, personal statements, and action plans. You can find more details on our <a href='https://www.manzl.org/what-we-do/' target='_blank'>What We Do</a> page. What else may I help you with today?",
            "preparation": "<strong>Career Preparation Program:</strong><br><strong>Objective:</strong> Support final-year students in preparing for the job market.<br><strong>Duration:</strong> 12 weeks.<br><strong>Audience:</strong> Final-year students.<br><strong>Includes:</strong> Targeting job titles and companies, writing tailored resumes and cover letters, interview strategies, and networking/outreach tactics. You can find more details on our <a href='https://www.manzl.org/what-we-do/' target='_blank'>What We Do</a> page. What else may I help you with today?",
            "talks": "<strong>Industry Talks:</strong><br><strong>Objective:</strong> Offer mentees exposure to real-world career insights.<br><strong>Format:</strong> Expert speakers from various industries share their professional journeys and advice.<br><strong>Benefit:</strong> Helps mentees see diverse career paths and opportunities. What else may I help you with today?"
        },
        "impact": "We have mentored over 500 youth from underserved communities, creating pathways for empowerment, social mobility, and breaking the cycle of poverty. Our team of more than 300 mentors has contributed thousands of mentorship hours to build confidence and career readiness. Would you like to hear mentee success stories or review impact statistics?",
        "team": {
            "overview": "Our leadership team consists of dedicated professionals passionate about education and social impact. The co-founders are Shaan Mehdi, Umad Khan, and Shayaan Mehdi. Our Communications Lead is Irtaza Nawazish. We also have a talented supporting team and student ambassadors. Would you like detailed backgrounds or stories about their professional journey and contributions?",
            "shaan": "<strong>Shaan Mehdi, Co-Founder:</strong> A Policy Analyst at the Government of Canada, currently completing a Master’s in Public & International Affairs at the University of Ottawa. Born in Pakistan, raised in the UAE, and now based in Canada. Dedicated to education and social impact.",
            "umad": "<strong>Umad Khan, Co-Founder:</strong> A renewable energy and sustainability professional, holds an engineering degree and MBA, with over a decade of global experience.",
            "shayaan": "<strong>Shayaan Mehdi, Co-Founder:</strong> A tech and AI enthusiast, with a BA in Psychology and a Master of Management in AI; passionate about leveraging technology for social change.",
            "irtaza": "<strong>Irtaza Nawazish, Communications Lead:</strong> Holds an MSc in International Development; works in management consulting and finance, focused on socio-economic development and financial inclusion.",
            "supporting": "Our supporting team includes Talisca Naidoo (Operations Coordinator), Momina Shafi (Social Media Coordinator), Rameen Rauf (Content Manager), and Muhammad Uzair (Data Analyst). Our Student Ambassadors are Hamna Arshad and Narjis Ali."
        },
        "volunteer": "Professionals worldwide are invited to volunteer as mentors, supporting students in building English skills, confidence, and professional development. You can sign up through the ‘Become a Mentor’ link on the site or reach us directly via email at team@thementoringprogram.com. Would you like to hear about mentor responsibilities, time commitment, or read testimonials from our mentors?",
        "donations": "Financial contributions sustain our programs, enable resources, and help us scale our impact. Every donation significantly changes a mentee’s future. You can donate via the GoFundMe page linked on our site’s ‘Donate’ button. Would you like a breakdown of how funds are allocated or success stories made possible by donations?",
        "contact": "For any inquiries, you can contact us at team@thementoringprogram.com. You can also subscribe to updates via the ‘Stay up to date’ form on our site (JavaScript must be enabled). Would you like step-by-step guidance to subscribe or send an email?",
        "blog": "Our Blog section offers updates, mentee stories, and insights—though content may still be under development. Our homepage also features testimonials and impact highlights to provide real-life context. Would you like direct links to blog posts, mentee stories, or impact features?"
    };

    const keywords = {
        "roles": {
            "student": ["student"],
            "mentor": ["mentor", "professional"],
            "donor": ["donor", "supporter"],
            "visitor": ["visitor", "general", "browsing"]
        },
        "mission": ["mission", "vision", "purpose", "about"],
        "programs": {
            "overview": ["program", "programs", "what you do", "courses"],
            "english": ["english", "communication"],
            "exploration": ["career exploration", "exploration"],
            "preparation": ["career preparation", "preparation"],
            "talks": ["industry talks", "talks"]
        },
        "impact": ["impact", "achievements", "statistics", "results"],
        "team": {
            "overview": ["team", "leadership", "founders", "people"],
            "shaan": ["shaan mehdi", "shaan"],
            "umad": ["umad khan", "umad"],
            "shayaan": ["shayaan mehdi", "shayaan"],
            "irtaza": ["irtaza nawazish", "irtaza"],
            "supporting": ["supporting team", "coordinators", "ambassadors"]
        },
        "volunteer": ["volunteer", "mentor", "get involved", "sign up"],
        "donations": ["donate", "donations", "support", "contribute", "gofundme"],
        "contact": ["contact", "email", "newsletter", "subscribe"],
        "blog": ["blog", "testimonials", "stories", "news"]
    };

    function addMessage(message, sender) {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message", sender === "user" ? "user-message" : "bot-message");
        messageElement.innerHTML = message;
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getBotResponse(userMessage) {
        const message = userMessage.toLowerCase();

        if (!userRole) {
            for (const role in keywords.roles) {
                if (keywords.roles[role].some(k => message.includes(k))) {
                    userRole = role;
                    return responses.role_prompt[role];
                }
            }
        }

        // Check for specific sub-topics first
        for (const topic in keywords) {
            if (typeof keywords[topic] === 'object' && topic !== 'roles') {
                for (const subTopic in keywords[topic]) {
                    if (keywords[topic][subTopic].some(k => message.includes(k))) {
                        return responses[topic][subTopic];
                    }
                }
            }
        }

        // Check for top-level topics
        for (const topic in keywords) {
            if (Array.isArray(keywords[topic])) {
                if (keywords[topic].some(k => message.includes(k))) {
                    return responses[topic];
                }
            }
        }

        return responses.default;
    }

    function handleUserInput() {
        const message = messageInput.value.trim();
        if (message) {
            addMessage(message, "user");
            messageInput.value = "";
            setTimeout(() => {
                const botResponse = getBotResponse(message);
                addMessage(botResponse, "bot");
            }, 500);
        }
    }

    sendButton.addEventListener("click", handleUserInput);
    messageInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleUserInput();
        }
    });

    // Initial greeting
    setTimeout(() => {
        addMessage(responses["greeting"], "bot");
    }, 1000);
});
