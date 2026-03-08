# Toxic Word Detection System

The **Toxic Word Detection System** is an ML-based application designed to identify bullying, toxic, or sarcastic comments in public applications. It categorizes comments into various levels of toxicity (toxic, severe toxic, obscene, threat, insult, identity hate) and allows super-users to manage these comments.

## Project Structure

- `/documentation`: Contains project abstracts, presentations, and design diagrams.
- `/given model`: Original model design files and diagrams.
- `/miniproject/miniproject/frontend-mini-project`: React/Vite frontend.
- `/miniproject/miniproject/backend-mini-project`: Node.js/Express backend.
- `/miniproject/miniproject/ml-server`: Flask-based ML inference server.

## Features

- **Toxicity Identification**: Real-time classification of text comments.
- **Ranking**: Identifying the severity of comments.
- **Super User Dashboard**: View flagged comments and take action (delete or keep).
- **Public Integration**: Designed to be integrated into public comment sections.

---

## Setup and Installation

### 1. ML Server (Python)
The ML server handles the actual prediction using a pre-trained Keras model.

1. Navigate to `miniproject/miniproject/ml-server`.
2. (Optional) Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. **Important**: Since the backend also uses port 5000, start the ML server on port **5001**:
   ```bash
   flask run --port=5001
   ```

### 2. Backend (Node.js)
The backend manages users, comments, and interactions with the ML server.

1. Navigate to `miniproject/miniproject/backend-mini-project`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup environment variables:
   - Copy `.env.example` to `.env`.
   - Update `MONGO_URI` with your MongoDB connection string.
   - Update other credentials as needed.
4. Start the server:
   ```bash
   node server.js
   ```
   (Runs on port 5000).

### 3. Frontend (React/Vite)
The user interface for the application.

1. Navigate to `miniproject/miniproject/frontend-mini-project`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   (Typically runs on port 5173).

---

## Recent Project Changes & Security

To prepare this project for GitHub, the following changes were implemented:

- **Consolidated Repository**: Multiple nested Git repositories were cleaned up into this single root repository.
- **Security Hardening**:
  - Sensitive files like `.env` and `serviceAccountKey.json` are now ignored via `.gitignore`.
  - Created `.env.example` templates for easier configuration.
- **Dependency Management**:
  - `node_modules` and Python virtual environments (`mlenv`) were removed and added to `.gitignore` to keep the repository lightweight.
- **Cleanup**: Large archives (like `miniproject.zip`) were excluded to stay within GitHub's file size limits.

## Contributors
- Manikandan ([manikandans007](https://github.com/manikandans007))
