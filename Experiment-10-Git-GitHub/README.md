# Experiment 10 – Version Control and GitHub Submission

**Aim:** Initialize and manage a Git repository, create commits, connect a GitHub remote, push the main branch, and keep credentials/secrets out of the repository.

## Procedure

1. Create an empty GitHub repository named `FSD-Workshop-I-Experiments` (do not add a remote README if the local project already has one).
2. In the repository root, verify `.gitignore` excludes `node_modules/` and `.env`.
3. Initialize Git, stage files and make a commit.
4. Add the GitHub remote and push `main`.
5. Verify the README, source files and experiment directories appear on GitHub; confirm `.env` and `node_modules/` are absent.

## Initial repository setup

Run these commands from the root folder:

```bash
git init
git branch -M main
git add README.md .gitignore render.yaml GIT-COMMIT-MESSAGES.md output
 git commit -m "Initial commit: FSD Workshop-I experiments"
```

## Connect to GitHub

Create the empty repository on GitHub, then replace `YOUR-USERNAME` below:

```bash
git remote add origin https://github.com/YOUR-USERNAME/FSD-Workshop-I-Experiments.git
git push -u origin main
```

## Commit and push experiment-by-experiment

The assignment instructions require one clear commit and push after each experiment, in order. From the repository root, run the appropriate commands after finishing and capturing that experiment's genuine screenshot:

```bash
git add Experiment-01-Event-Loop output/Experiment-01.png
git commit -m "Experiment 01: Node.js event loop"
git push

# Repeat the same add / commit / push pattern for Experiments 02 through 12.
```

Use the exact commit message list supplied in the project delivery notes. If you make edits later, use an additional descriptive commit rather than rewriting the earlier experiment history.

## Expected result

Git reports a successful commit and push. The GitHub repository contains the organized experiments, root README, `.gitignore`, package files, and output screenshots. The repository must not contain `node_modules/`, `.env`, database passwords or API keys.

Capture the actual terminal and GitHub repository views as `output/Experiment-10.png`.
