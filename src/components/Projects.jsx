import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'
import './Projects.css'

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Mobile App',
    'AI / Data',
    'Web System',
  ]

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === selectedCategory
        )

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* Heading */}
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="projects-label">
              Featured Projects
            </p>

            <h2 className="projects-title">
              Things I've built
            </h2>
          </div>

          <p className="projects-introduction">
            A selection of individual and collaborative projects showcasing my technical skills, problem-solving abilities, and experience working with different technologies.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-button ${
                selectedCategory === category
                  ? 'active'
                  : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects */}
        <motion.div
          className="projects-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 20,
                  scale: 0.96,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
              >
                <ProjectCard
                  title={project.title}
                  category={project.category}
                  status={project.status}
                  description={project.description}
                  technologies={project.technologies}
                  image={project.image}
                  githubUrl={project.githubUrl}
                  liveUrl={project.liveUrl}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}

export default Projects