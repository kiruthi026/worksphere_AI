const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/db');
const User = require('./models/User');
const Task = require('./models/Task');
const Project = require('./models/Project');

// Associations
Project.hasMany(Task, { foreignKey: 'projectId', as: 'tasks' });
Task.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection and Sync
sequelize.authenticate()
    .then(() => {
        console.log('SQL Database connected successfully.');
        return sequelize.sync({ alter: true }); // Sync models with changes
    })
    .then(() => {
        console.log('Database synced');
        seedUser();
        seedProjects();
    })
    .catch(err => {
        console.error('Unable to connect to the SQL database:', err);
    });

// Seed default users if not exists
async function seedUser() {
    try {
        const usersToSeed = [
            {
                email: 'kiruthi@taskflow.com',
                name: 'kiruthika',
                title: 'Product Manager',
                location: 'San Francisco, CA',
                password: 'kiruthi2612',
                phoneNumber: '+1 (555) 123-4567',
                department: 'Product Development',
                employeeId: 'TF-2847',
                joinDate: 'January 15, 2022',
                manager: 'Sarah Johnson',
                workHours: '9:00 AM - 6:00 PM',
                timeZone: 'PST (UTC-8)',
                language: 'English (US)'
            },
            {
                email: 'sarah.johnson@company.com',
                name: 'Sarah Johnson',
                title: 'Senior Designer',
                location: 'New York, NY',
                password: 'password123',
                department: 'Design',
                employeeId: 'TF-1001'
            },
            {
                email: 'michael.chen@company.com',
                name: 'Michael Chen',
                title: 'Full Stack Developer',
                location: 'San Francisco, CA',
                password: 'password123',
                department: 'Engineering',
                employeeId: 'TF-1002'
            },
            {
                email: 'emma.davis@company.com',
                name: 'Emma Davis',
                title: 'QA Engineer',
                location: 'Austin, TX',
                password: 'password123',
                department: 'Quality Assurance',
                employeeId: 'TF-1003'
            }
        ];

        for (const userData of usersToSeed) {
            const [user, created] = await User.findOrCreate({
                where: { email: userData.email },
                defaults: userData
            });

            if (!created) {
                // Update existing user with default values if they are missing
                await user.update({
                    phoneNumber: user.phoneNumber || userData.phoneNumber,
                    department: user.department || userData.department,
                    employeeId: user.employeeId || userData.employeeId,
                    joinDate: user.joinDate || userData.joinDate,
                    manager: user.manager || userData.manager,
                    workHours: user.workHours || userData.workHours,
                    timeZone: user.timeZone || userData.timeZone,
                    language: user.language || userData.language
                });
            }
        }
        console.log('Database seeded with team members');
    } catch (err) {
        console.error('Error seeding/updating users:', err);
    }
}

// Seed default projects if not exists
async function seedProjects() {
    try {
        const projectsToSeed = [
            { name: 'Mobile App', color: 'bg-green-500' },
            { name: 'Marketing Campaign', color: 'bg-orange-500' },
            { name: 'Website Redesign', color: 'bg-blue-500' },
            { name: 'Q1 Roadmap', color: 'bg-purple-500' }
        ];

        for (const projectData of projectsToSeed) {
            await Project.findOrCreate({
                where: { name: projectData.name },
                defaults: projectData
            });
        }
        console.log('Database seeded with projects');
    } catch (err) {
        console.error('Error seeding projects:', err);
    }
}

// Routes
// GET /api/users - Get all team members
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email', 'title', 'department']
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/user/profile
app.get('/api/user/profile', async (req, res) => {
    try {
        const user = await User.findOne();
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/login
app.post('/api/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const { Op } = require('sequelize');
        const user = await User.findOne({
            where: {
                [Op.or]: [
                    { name: username },
                    { email: username }
                ],
                password: password
            }
        });

        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        res.json({
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                title: user.title
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put('/api/user/profile', async (req, res) => {
    try {
        const {
            name, title, email, location, phoneNumber,
            timeZone, language, department, employeeId,
            joinDate, manager, workHours
        } = req.body;

        const user = await User.findOne();
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (name) user.name = name;
        if (title) user.title = title;
        if (email) user.email = email;
        if (location) user.location = location;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (timeZone) user.timeZone = timeZone;
        if (language) user.language = language;
        if (department) user.department = department;
        if (employeeId) user.employeeId = employeeId;
        if (joinDate) user.joinDate = joinDate;
        if (manager) user.manager = manager;
        if (workHours) user.workHours = workHours;

        await user.save();
        res.json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST /api/users - Add a new team member
app.post('/api/users', async (req, res) => {
    try {
        const { name, email, password, title, department, location, phoneNumber, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required.' });
        }

        const existing = await User.findOne({ where: { email } });
        if (existing) {
            return res.status(409).json({ message: 'A user with this email already exists.' });
        }

        const count = await User.count();
        const employeeId = `TF-${1000 + count + 1}`;

        const newUser = await User.create({
            name,
            email,
            password,
            title: title || role || 'Team Member',
            department: department || 'General',
            location: location || 'Not specified',
            phoneNumber: phoneNumber || '',
            employeeId,
            joinDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        });

        res.status(201).json({
            message: 'Team member added successfully',
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                title: newUser.title,
                department: newUser.department,
                employeeId: newUser.employeeId,
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/users/:id - Remove a team member
app.delete('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        await user.destroy();
        res.json({ message: 'Team member removed successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ============ TASK ROUTES ============

// POST /api/tasks - Create a new task
app.post('/api/tasks', async (req, res) => {
    try {
        const {
            title, description, priority, status, dueDate, assignee,
            tags, subtasks, attachments, links, comments, taggedMembers,
            recurrence, reminder, visibility, autoAssign, notifications, createdBy
        } = req.body;

        // Validate required fields
        if (!title) {
            return res.status(400).json({ message: 'Task title is required' });
        }

        const task = await Task.create({
            title,
            description,
            priority: priority || 'Medium',
            status: status || 'To Do',
            dueDate,
            assignee,
            tags: tags || [],
            subtasks: subtasks || [],
            attachments: attachments || [],
            links: links || [],
            comments: comments || [],
            taggedMembers: taggedMembers || [],
            recurrence: recurrence || 'None',
            reminder,
            visibility: visibility || 'public',
            autoAssign: autoAssign || false,
            notifications: notifications !== undefined ? notifications : true,
            createdBy
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/tasks - Get all tasks
app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.findAll({
            order: [['createdAt', 'DESC']]
        });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/tasks/:id - Get a single task by ID
app.get('/api/tasks/:id', async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/tasks/:id - Update a task
app.put('/api/tasks/:id', async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const {
            title, description, priority, status, dueDate, assignee,
            tags, subtasks, attachments, links, comments, taggedMembers,
            recurrence, reminder, visibility, autoAssign, notifications
        } = req.body;

        // Update fields if provided
        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (priority !== undefined) task.priority = priority;
        if (status !== undefined) task.status = status;
        if (dueDate !== undefined) task.dueDate = dueDate;
        if (assignee !== undefined) task.assignee = assignee;
        if (tags !== undefined) task.tags = tags;
        if (subtasks !== undefined) task.subtasks = subtasks;
        if (attachments !== undefined) task.attachments = attachments;
        if (links !== undefined) task.links = links;
        if (comments !== undefined) task.comments = comments;
        if (taggedMembers !== undefined) task.taggedMembers = taggedMembers;
        if (recurrence !== undefined) task.recurrence = recurrence;
        if (reminder !== undefined) task.reminder = reminder;
        if (visibility !== undefined) task.visibility = visibility;
        if (autoAssign !== undefined) task.autoAssign = autoAssign;
        if (notifications !== undefined) task.notifications = notifications;

        await task.save();
        res.json({
            message: 'Task updated successfully',
            task
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.destroy();
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ============ SUBTASK ROUTES ============

// POST /api/tasks/:id/subtasks - Add a subtask to a task
app.post('/api/tasks/:id/subtasks', async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const { title, dueDate } = req.body;
        if (!title) {
            return res.status(400).json({ message: 'Subtask title is required' });
        }

        // Get current subtasks or initialize empty array
        const subtasks = task.subtasks || [];

        // Create new subtask with unique ID
        const newSubtask = {
            id: Date.now().toString(), // Simple unique ID
            title,
            dueDate: dueDate || null,
            completed: false
        };

        // Add new subtask to array
        subtasks.push(newSubtask);

        // Update task with new subtasks array
        task.subtasks = subtasks;
        await task.save();

        res.status(201).json({
            message: 'Subtask added successfully',
            subtask: newSubtask,
            task
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE /api/tasks/:taskId/subtasks/:subtaskId - Delete a subtask
app.delete('/api/tasks/:taskId/subtasks/:subtaskId', async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const subtasks = task.subtasks || [];
        const subtaskIndex = subtasks.findIndex(st => st.id === req.params.subtaskId);

        if (subtaskIndex === -1) {
            return res.status(404).json({ message: 'Subtask not found' });
        }

        // Remove subtask from array
        subtasks.splice(subtaskIndex, 1);

        // Update task with modified subtasks array
        task.subtasks = subtasks;
        await task.save();

        res.json({
            message: 'Subtask deleted successfully',
            task
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/tasks/:taskId/subtasks/:subtaskId - Update a subtask
app.put('/api/tasks/:taskId/subtasks/:subtaskId', async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.taskId);
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const subtasks = task.subtasks || [];
        const subtaskIndex = subtasks.findIndex(st => st.id === req.params.subtaskId);

        if (subtaskIndex === -1) {
            return res.status(404).json({ message: 'Subtask not found' });
        }

        const { title, dueDate, completed } = req.body;

        // Update subtask fields
        if (title !== undefined) subtasks[subtaskIndex].title = title;
        if (dueDate !== undefined) subtasks[subtaskIndex].dueDate = dueDate;
        if (completed !== undefined) subtasks[subtaskIndex].completed = completed;

        // Update task with modified subtasks array
        task.subtasks = subtasks;
        await task.save();

        res.json({
            message: 'Subtask updated successfully',
            subtask: subtasks[subtaskIndex],
            task
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// ============ PROJECT ROUTES ============

// GET /api/projects - Get all projects
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await Project.findAll({
            order: [['createdAt', 'ASC']]
        });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/projects - Create a new project
app.post('/api/projects', async (req, res) => {
    try {
        const { name, color } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Project name is required' });
        }
        const project = await Project.create({ name, color: color || 'bg-blue-500' });
        res.status(201).json(project);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
