export interface Project {
    title: string;
    description: string;
    techStack: string[];
    features: string[];
    link?: string;
    github?: string;
}

export interface SkillGroup {
    category: string;
    items: string[];
}

export interface Education {
    degree: string;
    institution: string;
    location: string;
    period: string;
    cgpa: string;
}

export interface PortfolioData {
    name: string;
    role: string;
    tagline: string;
    about: string;
    education: Education[];
    skills: SkillGroup[];
    projects: Project[];
    achievements: string[];
    contact: {
        email: string;
        linkedin: string;
        github: string;
        location: string;
    };
}

export const portfolioData: PortfolioData = {
    name: "Naresh Chavan",
    role: "Full-Stack Developer & ML Enthusiast",
    tagline: "Building secure, scalable web applications and exploring the frontiers of Machine Learning.",
    about: "I am a Computer Science undergraduate with a passion for building full-stack applications and integrating machine learning solutions. With a strong foundation in the MERN stack and Java, I focus on creating user-centric, secure, and efficient digital experiences.",
    education: [
        {
            degree: "B.E. - Computer Science and Engineering",
            institution: "Ramaiah Institute of Technology",
            location: "Bengaluru, Karnataka",
            period: "2022 – 2026",
            cgpa: "8.65 CGPA"
        },
        {
            degree: "Upper Secondary Education - PU Boards",
            institution: "Sarvajna PU Science College",
            location: "Kalaburagi, Karnataka",
            period: "2019 – 2021",
            cgpa: "89.83 %"
        },
        {
            degree: "Higher And Primary Education - State Boards",
            institution: "Adarsh Vidyalaya",
            location: "Bhemalli, Karnataka",
            period: "2015 – 2019",
            cgpa: "88.96 %"
        }
    ],
    skills: [
        {
            category: "Frontend",
            items: ["React.js", "Next.js", "Tailwind CSS", "TypeScript", "JavaScript"]
        },
        {
            category: "Backend",
            items: ["Node.js", "Express.js", "MongoDB", "Java", "JDBC", "MySQL"]
        },
        {
            category: "Machine Learning",
            items: ["Python", "TensorFlow", "Scikit-learn", "Flask"]
        },
        {
            category: "Security & Tools",
            items: ["JWT", "Git", "Docker", "Postman", "Secure Web Apps"]
        }
    ],
    projects: [
        {
            title: "E-Ballot",
            description: "A secure online voting system built with the MERN stack, ensuring transparency and data integrity.",
            techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
            features: [
                "Secure user authentication with JWT",
                "Encrypted vote storage",
                "Real-time result updates",
                "Admin dashboard for election management"
            ],
            github: "https://github.com/nareshchavan9/E-Ballot-System.git"
        },
        {
            title: "Animal Image Classifier",
            description: "A machine learning application that identifies various animal species from images with high accuracy.",
            techStack: ["Python", "TensorFlow", "Flask", "Keras"],
            features: [
                "Deep learning model (CNN) for image recognition",
                "User-friendly web interface for image upload",
                "Real-time prediction with confidence scores",
                "Support for multiple animal categories"
            ],
            github: "https://github.com/nareshchavan9/Animal_Image_Classifier"
        },
        {
            title: "University Management System",
            description: "A comprehensive Java-based system for managing student records, faculty, and academic courses.",
            techStack: ["Java", "JDBC", "MySQL", "Swing/AWT"],
            features: [
                "Database-driven record management",
                "Automated grade calculation",
                "Fee management and reporting",
                "Role-based access for students and staff"
            ],
            github: "https://github.com/nareshchavan/university-management" // Placeholder
        },
        {
            title: "Corporate Taxi Booking System",
            description: "A comprehensive microservices-based system for managing corporate taxi bookings with robust role-based access control.",
            techStack: ["Microservices", "Spring Boot", "React.js", "MySQL", "Docker"],
            features: [
                "Role-based access control (Admin/Employee)",
                "Service-to-service communication via Eureka",
                "Real-time booking management",
                "Scalable microservices architecture"
            ],
            github: "https://github.com/nareshchavan9/Taxi-Booking-System.git"
        }
    ],
    achievements: [
        "Maintained a CGPA of 8.65 throughout B.E. studies.",
        "Developed several full-stack projects focusing on security and scalability.",
        "Integrated machine learning models into web applications for real-world use cases."
    ],
    contact: {
        email: "nareshchavan1000@gmail.com",
        linkedin: "https://www.linkedin.com/in/naresh-chavan-57ab932a5",
        github: "https://github.com/nareshchavan9",
        location: "India"
    }
};
