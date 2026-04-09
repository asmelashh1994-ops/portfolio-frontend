 
import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getSkills, getProjects, getBlogs, createSkill } from '../services/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [newSkill, setNewSkill] = useState({ skill_name: '', level: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [skillsRes, projectsRes, blogsRes] = await Promise.all([
        getSkills(1),
        getProjects(),
        getBlogs(),
      ]);
      setSkills(skillsRes.data);
      setProjects(projectsRes.data);
      setBlogs(blogsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleCreateSkill = async (e) => {
    e.preventDefault();
    try {
      const res = await createSkill(newSkill);
      setSkills([...skills, res.data]);
      setNewSkill({ skill_name: '', level: 0 });
    } catch (error) {
      console.error('Error creating skill:', error);
    }
  };

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
      
      <section className="add-skill">
        <h2>Add New Skill</h2>
        <form onSubmit={handleCreateSkill}>
          <input
            type="text"
            placeholder="Skill Name"
            value={newSkill.skill_name}
            onChange={(e) => setNewSkill({ ...newSkill, skill_name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Level (0-100)"
            value={newSkill.level}
            onChange={(e) => setNewSkill({ ...newSkill, level: parseInt(e.target.value) })}
            min="0"
            max="100"
            required
          />
          <button type="submit">Add Skill</button>
        </form>
      </section>

      <section className="skills">
        <h2>My Skills</h2>
        <div className="skills-list">
          {skills.map((skill) => (
            <div key={skill.id} className="skill-card">
              <h3>{skill.skill_name}</h3>
              <div className="skill-level">
                <div className="progress-bar" style={{ width: `${skill.level}%` }}>
                  {skill.level}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;