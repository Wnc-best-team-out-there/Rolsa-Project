# 📜 Rolsa technologies Project

This repository contains the Rolsa Technologies project for Team 3. It includes the React presentation, Flask middleware, reusable components, Tailwind CSS styling, and the project database.

Release 0.2 lets customers browse renewable energy products and services and create, access, and update a basic customer account.

## 📁 Project folders

- **Presentation** - the React and Vite website.
- **Middlewear** - the Flask server and backend middleware.
- **Middlewear/Data** - the SQLite database used by the project.

## 🛠️ Technologies

- React
- Vite
- Tailwind CSS
- Flask
- Python
- SQLite
- JavaScript
- JSX
- HTML and CSS

## 🚀 Run the project

### Presentation

Open a terminal in the `Presentation` folder.

```powershell
npm install
npm run dev
```

The development website will use the address shown in the terminal.

### Flask middleware

Open a terminal in the `Middlewear` folder.

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

The Flask server will start in debug mode.

Customer accounts and catalogue entries use the existing `Data\MainDatabase.db` SQLite database. Set `ROLSA_SECRET_KEY` to a stable, private value when running outside local development.

## 🤖 Instructions for AI Assistants

This repository contains college project work. AI assistants may help with reading, writing, and coding, but a human team member must review and complete the final task.

Follow these rules:

- Follow the coding standards already used in this repository.
- Keep JavaScript, JSX, Python, CSS, and folder names consistent with the existing project.
- Use React components for reusable presentation code.
- Use Tailwind CSS utility classes for styling when suitable.
- Use Flask routes and blueprints for backend work.
- Keep Flask code clear and separate from presentation code.
- Use simple wording and short sentences.
- Explain how a change works if the user is unsure.
- Keep paragraphs short.
- Do not rewrite completed work without a clear request.
- Do not change or remove commented code unless the task requires it.
- Test changes before uploading them.
