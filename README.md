TASK MANAGEMENT SYSTEM - MERN STACK
--------------------------------------------------
Developed by: Pujitha Podatharapu
Role: B.Tech Student (AI/ML)
Project Goal: Technical Assessment for Ethara Ai

1. PROJECT OVERVIEW
This is a full-stack Task Management application designed with Role-Based Access Control (RBAC). 
The system provides a secure environment for task distribution, tracking, and completion.

2. LIVE DEPLOYMENT LINKS
- Frontend (Live App): https://task-manager-frontend-production-7f98.up.railway.app/
- Backend (API): task-manager-backend-production-ebbc.up.railway.app

3. TECH STACK
- Frontend: React.js, Axios
- Backend: Node.js, Express.js
- Database: MongoDB Atlas (Cloud)
- Authentication: JSON Web Tokens (JWT) & Bcrypt.js
- Deployment: Railway (Cloud Platform)

4. CORE FEATURES
- Role-Based Access Control (RBAC):
  * Admin: Full visibility to assign tasks to specific members.
  * Member: Restricted view; can only see and manage tasks assigned to them.
- Secure Authentication: Password hashing with Bcrypt and session management via JWT.
- Input Validation: Implemented Regex-based validation for secure data entry.
- Cloud Infrastructure: Connected to a managed MongoDB Atlas cluster with global IP access.

5. DEMO INSTRUCTIONS
1. Visit the Frontend Live Link.
2. Sign up a 'Member' user first.
3. Sign up an 'Admin' user.
4. Log in as Admin -> You will see the Member in the dropdown. Assign them a task.
5. Log in as Member -> Verify the task is visible and update its status to 'Completed'.

6. REPOSITORY LINKS
- Frontend Repo: https://github.com/pujithapuji123/task-manager-frontend
- Backend Repo: https://github.com/pujithapuji123/task-manager-backend

--------------------------------------------------
Final submission for technical selection.
