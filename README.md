# GitHub Activity CLI

A simple command line tool that fetches and displays the recent public activity of any GitHub user.

This project uses the GitHub public events API to retrieve user activity and prints a readable summary directly in the terminal.

## Features

* Fetch recent public activity of a GitHub user
* Supports multiple event types:

  * Push events
  * Repository creation
  * Issues and issue comments
  * Pull requests and reviews
  * Stars
* Clean CLI-based usage
* Built with Node.js and Commander

## Installation

Clone the repository:

```bash
git clone https://github.com/N0909/GitHub-User-Activity.git
cd github-activity
```

Install dependencies:

```bash
npm install
```

If you want to use it as a global CLI:

```bash
npm link
```

## Usage

Run locally:

```bash
node github-activity.js <username>
```

If linked globally:

```bash
github-activity <username>
```

Example:

```bash
github-activity torvalds
```

## Example Output

```
Pushed commit into torvalds/linux
Created repository username/project-name
Created issue 12
Starred owner/repository
```

## Project Structure

```
github-activity.js
package.json
```

## Technologies Used

* Node.js
* Commander
* GitHub REST API

## Credit

This project idea is based on the roadmap.sh backend project:

[https://roadmap.sh/projects/github-user-activity](https://roadmap.sh/projects/github-user-activity)

