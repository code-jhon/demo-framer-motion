import { motion } from 'framer-motion'
import './ProfilePage.css'

const ProfilePage = () => {
  const profileData = {
    name: "Jhon Avila",
    title: "Senior Full-Stack Developer",
    location: "Remote",
    about: "Passionate software engineer with expertise in building scalable web applications. Experienced in React, Node.js, and cloud technologies. Love creating elegant solutions to complex problems.",
    experience: [
      {
        id: 1,
        company: "Tech Innovations Inc.",
        role: "Senior Full-Stack Developer",
        period: "2021 - Present",
        description: "Leading development of enterprise-grade web applications using React, Node.js, and AWS."
      },
      {
        id: 2,
        company: "Digital Solutions Co.",
        role: "Full-Stack Developer",
        period: "2019 - 2021",
        description: "Developed and maintained multiple client-facing applications with modern JavaScript frameworks."
      },
      {
        id: 3,
        company: "StartUp Ventures",
        role: "Frontend Developer",
        period: "2017 - 2019",
        description: "Built responsive user interfaces and implemented interactive features for web applications."
      }
    ],
    skills: [
      "JavaScript", "TypeScript", "React", "Node.js",
      "Python", "AWS", "Docker", "PostgreSQL",
      "MongoDB", "GraphQL", "REST APIs", "CI/CD"
    ],
    education: {
      degree: "B.S. in Computer Science",
      school: "State University",
      year: "2017"
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  const cardHover = {
    scale: 1.02,
    boxShadow: "0 15px 40px rgba(84, 119, 146, 0.2)",
    transition: { duration: 0.3 }
  }

  return (
    <div className="profile-page">
      {/* Hero Section */}
      <motion.section
        className="hero-section"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="avatar"
          initial={{ scale: 0, rotateY: 0 }}
          animate={{
            scale: 1,
            rotateY: [0, 180, 360]
          }}
          transition={{
            scale: {
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2
            },
            rotateY: {
              duration: 2,
              delay: 1,
              ease: "easeInOut",
              times: [0, 0.5, 1]
            }
          }}
          whileHover={{
            scale: 1.1,
            rotateY: [0, 180, 360],
            transition: {
              scale: { duration: 0.3 },
              rotateY: { duration: 1, ease: "easeInOut", times: [0, 0.5, 1] }
            }
          }}
        >
          <img
            src="/profile.jpeg"
            alt={profileData.name}
            className="avatar-image"
          />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          {profileData.name}
        </motion.h1>
        <motion.p
          className="title"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          {profileData.title}
        </motion.p>
        <motion.p
          className="location"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          📍 {profileData.location}
        </motion.p>
      </motion.section>

      {/* About Section */}
      <motion.section
        className="about-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2 variants={itemVariants}>About</motion.h2>
        <motion.p variants={itemVariants}>
          {profileData.about}
        </motion.p>
      </motion.section>

      {/* Experience Section */}
      <motion.section
        className="experience-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2 variants={itemVariants}>Experience</motion.h2>
        <div className="experience-list">
          {profileData.experience.map((exp) => (
            <motion.div
              key={exp.id}
              className="experience-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <h3>{exp.role}</h3>
              <h4>{exp.company}</h4>
              <p className="period">{exp.period}</p>
              <p className="description">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        className="skills-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2 variants={itemVariants}>Skills</motion.h2>
        <motion.div className="skills-grid">
          {profileData.skills.map((skill, index) => (
            <motion.div
              key={skill}
              className="skill-tag"
              variants={itemVariants}
              whileHover={{
                scale: 1.1,
                backgroundColor: "#547792",
                color: "#ffffff",
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Education Section */}
      <motion.section
        className="education-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.h2 variants={itemVariants}>Education</motion.h2>
        <motion.div
          className="education-card"
          variants={itemVariants}
          whileHover={cardHover}
        >
          <h3>{profileData.education.degree}</h3>
          <h4>{profileData.education.school}</h4>
          <p className="year">{profileData.education.year}</p>
        </motion.div>
      </motion.section>
    </div>
  )
}

export default ProfilePage
