document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById("chat-box");
    const messageInput = document.getElementById("message");
    const sendButton = document.getElementById("send");

    let userRole = null;

    const responses = {
        "default": "I'm sorry, I don't understand. Could you please rephrase your question? You can ask me about Manzl's mission, programs, volunteering, donations, or our team.",
        "greeting": "Hello, welcome to Manzl’s virtual assistant. I can provide information on Manzl’s mission, programs, volunteering, donations, and more. Are you a student, mentor, donor, or visitor?",
        "role_prompt": {
            "student": "It's great to have you here! As a student, you can benefit from our mentorship programs. What would you like to know about? Our programs, our mission, or something else?",
            "mentor": "Thank you for your interest in becoming a mentor! Your help is invaluable. Would you like to learn more about our mentoring programs or how to get involved?",
            "donor": "We're so grateful for your support! Donations are crucial for our work. Would you like to know more about our impact or how to donate?",
            "visitor": "Welcome to Manzl! We're glad you're here. You can ask me about our mission, programs, or anything else you'd like to know."
        },
        "mission": "Manzl’s mission is to empower underserved Pakistani students by bridging the educational gap between Urdu-medium and English-medium schools. We were founded in 2020 by Pakistani-Canadian co-founders with the values of educational equity, empowerment, and breaking the cycle of poverty. You can learn more on our <a href='https://www.manzl.org/about/' target='_blank'>About page</a>. Would you like to learn more about our programs or how to get involved?",
        "programs_student": "We have several programs designed for students like you: the <strong>English Communication</strong> program, the <strong>Career Exploration</strong> program, and the <strong>Career Preparation</strong> program. You can find more details on our <a href='https://www.manzl.org/what-we-do/' target='_blank'>What We Do page</a>. Are you interested in a specific program?",
        "programs_mentor": "As a mentor, you would guide students through one of our three programs: <strong>English Communication</strong>, <strong>Career Exploration</strong>, or <strong>Career Preparation</strong>. Your commitment is about 12 weeks. You can find more information on our <a href='https://www.manzl.org/what-we-do/' target='_blank'>What We Do page</a>. Would you like to know how to sign up?",
        "programs": "We have several programs: the <strong>English Communication</strong> program, the <strong>Career Exploration</strong> program, and the <strong>Career Preparation</strong> program. We also host <strong>Industry Talks</strong> with experts. You can find more details on our <a href='https://www.manzl.org/what-we-do/' target='_blank'>What We Do page</a>. Which program interests you the most?",
        "volunteer": "Professionals can volunteer as mentors for our 12-week programs. If you're interested, please visit the “Become a Mentor” section on our website or email us at team@thementoringprogram.com. Would you like to know more about our programs or our team?",
        "donations": "You can donate via the GoFundMe link on our site. Your contribution helps us fund our programs and provide resources for our students. You can find the donation link on our <a href='https://gofund.me/9eb87b3e' target='_blank'>Donate page</a>. Would you like to know more about our impact?",
        "team": "Our team includes co-founders Shaan Mehdi, Umad Khan, and Shayaan Mehdi, as well as our Communications Lead, Irtaza Nawazish. They are all committed to Manzl’s mission. You can read more about them on our <a href='https://www.manzl.org/ourteam/' target='_blank'>Our Team page</a>. Would you like to know more about our mission or programs?",
        "impact": "We have mentored over 500 students and have a network of 300+ mentors. Our programs have helped students gain confidence and secure job placements. You can read student testimonials on our homepage. Would you like to learn about our programs?",
        "contact": "You can reach us at team@thementoringprogram.com. You can also subscribe to our newsletter on our website to stay up to date. Do you have any other questions?",
        "blog": "We have a blog with news and educational articles. You can find it on our <a href='https://www.manzl.org/blog/' target='_blank'>Blog page</a>. Would you like to know more about our programs?"
    };

    const keywords = {
        "roles": {
            "student": ["student"],
            "mentor": ["mentor"],
            "donor": ["donor"],
            "visitor": ["visitor", "just looking", "browsing"]
        },
        "programs": ["programs", "what you do", "courses"],
        "mission": ["mission", "history", "vision", "about"],
        "volunteer": ["mentor", "volunteer", "get involved", "sign up"],
        "donations": ["donate", "donation", "support"],
        "team": ["team", "founders", "who are you"],
        "impact": ["impact", "statistics", "success"],
        "contact": ["contact", "email", "newsletter"],
        "blog": ["blog", "articles", "news"]
    };

    function addMessage(message, sender) {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message", sender === "user" ? "user-message" : "bot-message");
        messageElement.innerHTML = message;
        chatBox.appendChild(messageElement);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getBotResponse(userMessage) {
        userMessage = userMessage.toLowerCase();

        if (!userRole) {
            for (const role in keywords.roles) {
                for (const keyword of keywords.roles[role]) {
                    if (userMessage.includes(keyword)) {
                        userRole = role;
                        return responses.role_prompt[role];
                    }
                }
            }
        }

        for (const topic in keywords) {
            if (topic === "roles") continue;
            for (const keyword of keywords[topic]) {
                if (userMessage.includes(keyword)) {
                    const roleSpecificResponseKey = `${topic}_${userRole}`;
                    if (responses[roleSpecificResponseKey]) {
                        return responses[roleSpecificResponseKey];
                    }
                    return responses[topic] || responses["default"];
                }
            }
        }
        return responses["default"];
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
