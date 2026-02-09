#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

async function getActivity(username) {
  const url = `https://api.github.com/users/${username}/events`;

  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
      },
    });

    if (!response.ok) {
      throw new Error(
        `Failed to fetch. Status Code: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

program
  .name("github-activity")
  .description("Fetch recent GitHub activity of a user")
  .argument("<username>", "GitHub username")
  .action(async (username) => {
    const data = await getActivity(username);

    if (!data || !Array.isArray(data)) {
      console.log("No activity found or API failed.");
      return;
    }

    data.forEach((event) => {
      switch (event.type) {
        case "PushEvent":
          console.log(`Pushed commit into ${event.repo.name}`);
          break;

        case "CreateEvent":
          console.log(`Created repository ${event.repo.name}`);
          break;

        case "IssueCommentEvent":
          console.log(
            `Commented on issue ${event.payload.issue.number}`
          );
          break;

        case "IssuesEvent":
          console.log(
            `Created issue ${event.payload.issue.number}`
          );
          break;

        case "WatchEvent":
          console.log(`Starred ${event.repo.name}`);
          break;

        case "PullRequestEvent":
          console.log(
            `Created pull request ${event.payload.pull_request.number}`
          );
          break;

        case "PullRequestReviewEvent":
          console.log(
            `Reviewed pull request ${event.payload.pull_request.number}`
          );
          break;

        case "PullRequestCommentEvent":
          console.log(
            `Commented on pull request ${event.payload.pull_request.number}`
          );
          break;

        default:
          console.log(event.type);
      }
    });
  });

program.parse(process.argv);
