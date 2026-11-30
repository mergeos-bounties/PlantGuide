# Contributing to PlantGuide

Thank you for your interest in contributing to PlantGuide — a plant identification and care guide application.

## Getting Started

1. **Fork** the repository on GitHub.
2. **Clone** your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/PlantGuide.git
   cd PlantGuide
   ```
3. **Set up a development environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate
   pip install -e ".[dev]"
   ```

## Good First Issues

If you're new to the project, check out issues tagged with `good-first-issue` in the [issue tracker](https://github.com/mergeos-bounties/PlantGuide/issues). These are beginner-friendly tasks that help you learn the codebase.

Suggested starting points:
- Adding a new plant species to `data/species/`
- Improving the CLI user experience
- Writing additional tests

## How to Contribute

- **Report bugs** by opening a GitHub Issue.
- **Suggest features** by opening a GitHub Issue with the `enhancement` label.
- **Add plant species** by contributing a new JSON file to `data/species/`.
- **Submit code** via a Pull Request.

## Development Workflow

1. Create a feature branch from `master`:
   ```bash
   git checkout -b feat/my-feature
   ```
2. Make your changes.
3. Run linting and tests:
   ```bash
   ruff check src tests
   pytest
   ```
4. Commit with a clear message:
   ```
   feat: add Monstera Adansonii species data
   ```
5. Push to your fork and open a Pull Request against `master`.
6. Link any related issues in the PR description using `Closes #N`.

## Code Style

- Follow PEP 8 conventions.
- Run `ruff check` before committing.
- Write tests for new functionality.

## Pull Request Checklist

- [ ] Code follows project style (ruff passes)
- [ ] Tests added / updated for new functionality
- [ ] All existing tests pass
- [ ] Documentation updated if needed
- [ ] PR description references related issues

## Need Help?

Open a [Discussion](https://github.com/mergeos-bounties/PlantGuide/discussions) or ask in the relevant issue.
# Contributing to PlantGuide

Thank you for your interest in contributing to PlantGuide! We welcome bug reports, feature additions, plant species catalogs, and documentation improvements.

## Claiming a Bounty (MergeOS MRG)

If you are working on a GitHub issue associated with a MergeOS bounty:
1. Star https://github.com/mergeos-bounties/mergeos and https://github.com/mergeos-bounties/PlantGuide.
2. Comment on the issue: `I claim this bounty`
3. Comment on MergeOS [Claim Token #1](https://github.com/mergeos-bounties/mergeos/issues/1) with a link to your issue.
4. Open a pull request to `master` with `Fixes #<issue-number>` in your PR description.

See [docs/BOUNTY.md](docs/BOUNTY.md) for full policy and details.

## Development Setup

1. Clone the repository and install in editable mode with development dependencies:
   ```bash
   pip install -e ".[dev]"
   ```
2. Verify your installation by running the test suite:
   ```bash
   pytest
   ```

## Running Tests & Checks

- Run tests with pytest:
  ```bash
  pytest
  ```
- Run formatting and lint checks:
  ```bash
  ruff check src tests
  ```

## Good First Issues

Looking for where to start? Look for issues labeled with `good first issue` in our issue tracker, or check out [docs/guides/README.md](docs/guides/README.md) for multilingual contributor guides on adding species photo packs and care cards.
# Contributing to PlantGuide

Thank you for your interest in contributing to PlantGuide! We welcome bug reports, feature additions, plant species catalogs, and documentation improvements.

## Claiming a Bounty (MergeOS MRG)

If you are working on a GitHub issue associated with a MergeOS bounty:
1. Star https://github.com/mergeos-bounties/mergeos and https://github.com/mergeos-bounties/PlantGuide.
2. Comment on the issue: `I claim this bounty`
3. Comment on MergeOS [Claim Token #1](https://github.com/mergeos-bounties/mergeos/issues/1) with a link to your issue.
4. Open a pull request to `master` with `Fixes #<issue-number>` in your PR description.

See [docs/BOUNTY.md](docs/BOUNTY.md) for full policy and details.

## Development Setup

1. Clone the repository and install in editable mode with development dependencies:
   ```bash
   pip install -e ".[dev]"
   ```
2. Verify your installation by running the test suite:
   ```bash
   pytest
   ```

## Running Tests & Checks

- Run tests with pytest:
  ```bash
  pytest
  ```
- Run formatting and lint checks:
  ```bash
  ruff check src tests
  ```

## Good First Issues

Looking for where to start? Look for issues labeled with `good first issue` in our issue tracker, or check out [docs/guides/README.md](docs/guides/README.md) for multilingual contributor guides on adding species photo packs and care cards.
